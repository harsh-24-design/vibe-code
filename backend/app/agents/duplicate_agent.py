from typing import List, Dict, Any
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from app.db.database import get_collection
from app.core.config import settings

def detect_duplicates(title: str, description: str, current_complaint_id: str = "") -> List[Dict[str, Any]]:
    """
    Compares incoming complaint against historical records using TF-IDF text similarity
    and semantic matching.
    """
    complaints_col = get_collection("complaints")
    existing_complaints = complaints_col.find()
    
    # Filter out current complaint if updating
    valid_historical = [c for c in existing_complaints if c.get("complaint_id") != current_complaint_id]
    if not valid_historical:
        return []
        
    query_text = f"{title}. {description}"
    corpus = [query_text] + [f"{c.get('title', '')}. {c.get('description', '')}" for c in valid_historical]
    
    try:
        vectorizer = TfidfVectorizer(stop_words='english', min_df=1, ngram_range=(1, 2))
        tfidf_matrix = vectorizer.fit_transform(corpus)
        sim_scores = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:])[0]
    except Exception:
        return []
        
    matches = []
    for idx, score in enumerate(sim_scores):
        if score >= settings.SIMILARITY_RELATED_THRESHOLD:
            matched_c = valid_historical[idx]
            is_exact = bool(score >= settings.SIMILARITY_DUPLICATE_THRESHOLD)
            matches.append({
                "complaint_id": matched_c.get("complaint_id", ""),
                "title": matched_c.get("title", ""),
                "similarity_score": round(float(score), 3),
                "status": matched_c.get("status", "Submitted"),
                "created_at": matched_c.get("created_at", ""),
                "category": matched_c.get("category", "General"),
                "is_exact_duplicate": is_exact
            })
            
    matches.sort(key=lambda x: x["similarity_score"], reverse=True)
    return matches[:5]
