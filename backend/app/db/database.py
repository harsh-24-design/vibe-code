import os
import json
import uuid
from datetime import datetime, timezone
from typing import Dict, Any, List, Optional
import pymongo
from app.core.config import settings

class JSONDocCollection:
    """A resilient, zero-dependency JSON-backed document collection that mirrors MongoDB operations."""
    def __init__(self, data_dir: str, collection_name: str):
        self.collection_name = collection_name
        self.file_path = os.path.join(data_dir, f"{collection_name}.json")
        os.makedirs(data_dir, exist_ok=True)
        if not os.path.exists(self.file_path):
            with open(self.file_path, "w", encoding="utf-8") as f:
                json.dump([], f)

    def _read(self) -> List[Dict[str, Any]]:
        try:
            with open(self.file_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []

    def _write(self, docs: List[Dict[str, Any]]):
        with open(self.file_path, "w", encoding="utf-8") as f:
            json.dump(docs, f, indent=2, ensure_ascii=False)

    def _matches(self, doc: Dict[str, Any], query: Dict[str, Any]) -> bool:
        if not query:
            return True
        for key, val in query.items():
            if key == "$or" and isinstance(val, list):
                if not any(self._matches(doc, subq) for subq in val):
                    return False
            elif isinstance(val, dict):
                doc_val = doc.get(key)
                if "$in" in val and doc_val not in val["$in"]:
                    return False
                if "$ne" in val and doc_val == val["$ne"]:
                    return False
                if "$gt" in val and (doc_val is None or doc_val <= val["$gt"]):
                    return False
                if "$gte" in val and (doc_val is None or doc_val < val["$gte"]):
                    return False
                if "$lt" in val and (doc_val is None or doc_val >= val["$lt"]):
                    return False
                if "$lte" in val and (doc_val is None or doc_val > val["$lte"]):
                    return False
            else:
                if doc.get(key) != val:
                    return False
        return True

    def find(self, query: Optional[Dict[str, Any]] = None, sort: Optional[List[tuple]] = None, limit: Optional[int] = None) -> List[Dict[str, Any]]:
        docs = self._read()
        filtered = [d for d in docs if self._matches(d, query or {})]
        if sort:
            for field, direction in reversed(sort):
                filtered.sort(key=lambda x: str(x.get(field, "")), reverse=(direction == -1 or direction == pymongo.DESCENDING))
        if limit and limit > 0:
            filtered = filtered[:limit]
        return filtered

    def find_one(self, query: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        docs = self._read()
        for d in docs:
            if self._matches(d, query):
                return d
        return None

    def insert_one(self, doc: Dict[str, Any]) -> Any:
        docs = self._read()
        doc_copy = dict(doc)
        if "_id" not in doc_copy:
            doc_copy["_id"] = str(uuid.uuid4())
        docs.append(doc_copy)
        self._write(docs)
        class InsertResult:
            inserted_id = doc_copy["_id"]
        return InsertResult()

    def insert_many(self, new_docs: List[Dict[str, Any]]) -> Any:
        docs = self._read()
        inserted_ids = []
        for d in new_docs:
            d_copy = dict(d)
            if "_id" not in d_copy:
                d_copy["_id"] = str(uuid.uuid4())
            docs.append(d_copy)
            inserted_ids.append(d_copy["_id"])
        self._write(docs)
        class InsertManyResult:
            pass
        res = InsertManyResult()
        res.inserted_ids = inserted_ids
        return res

    def update_one(self, query: Dict[str, Any], update: Dict[str, Any], upsert: bool = False) -> bool:
        docs = self._read()
        for i, d in enumerate(docs):
            if self._matches(d, query):
                if "$set" in update:
                    docs[i].update(update["$set"])
                else:
                    docs[i].update(update)
                self._write(docs)
                return True
        if upsert:
            new_doc = dict(query)
            if "$set" in update:
                new_doc.update(update["$set"])
            if "_id" not in new_doc:
                new_doc["_id"] = str(uuid.uuid4())
            docs.append(new_doc)
            self._write(docs)
            return True
        return False

    def delete_one(self, query: Dict[str, Any]) -> bool:
        docs = self._read()
        orig_len = len(docs)
        docs = [d for d in docs if not self._matches(d, query)]
        if len(docs) != orig_len:
            self._write(docs)
            return True
        return False

    def count_documents(self, query: Optional[Dict[str, Any]] = None) -> int:
        docs = self._read()
        return len([d for d in docs if self._matches(d, query or {})])

    def distinct(self, field: str, query: Optional[Dict[str, Any]] = None) -> List[Any]:
        docs = self.find(query or {})
        return list({d.get(field) for d in docs if field in d and d.get(field) is not None})


class DatabaseManager:
    def __init__(self):
        self.use_mongo = False
        self.mongo_client = None
        self.mongo_db = None
        self.data_dir = settings.DATA_DIR
        self._init_connection()

    def _init_connection(self):
        try:
            client = pymongo.MongoClient(settings.MONGODB_URI, serverSelectionTimeoutMS=800)
            client.server_info()
            self.mongo_client = client
            self.mongo_db = client[settings.DATABASE_NAME]
            self.use_mongo = True
            print(f"[DB] Connected successfully to MongoDB at {settings.MONGODB_URI}")
        except Exception:
            self.use_mongo = False
            os.makedirs(self.data_dir, exist_ok=True)
            print(f"[DB] MongoDB unavailable. Initialized zero-dependency JSON Document Storage at {self.data_dir}")

    def get_collection(self, collection_name: str):
        if self.use_mongo and self.mongo_db is not None:
            return self.mongo_db[collection_name]
        return JSONDocCollection(self.data_dir, collection_name)

db_manager = DatabaseManager()

def get_collection(name: str):
    return db_manager.get_collection(name)
