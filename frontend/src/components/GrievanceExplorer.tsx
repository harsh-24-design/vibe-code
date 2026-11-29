"use client";

import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  ShieldAlert, 
  Eye, 
  Tag, 
  MapPin,
  Repeat
} from "lucide-react";
import { Complaint } from "../types";

interface GrievanceExplorerProps {
  complaints: Complaint[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onSelectComplaint: (id: string) => void;
}

export const GrievanceExplorer: React.FC<GrievanceExplorerProps> = ({
  complaints,
  selectedCategory,
  setSelectedCategory,
  onSelectComplaint,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const filtered = complaints.filter((c) => {
    const matchCat = selectedCategory === "All" || c.category === selectedCategory;
    const matchStatus = statusFilter === "All" || c.status === statusFilter;
    const matchPriority = priorityFilter === "All" || c.priority === priorityFilter;
    const matchSearch =
      searchTerm === "" ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.complaint_id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchStatus && matchPriority && matchSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Submitted":
        return <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-semibold">Submitted</span>;
      case "Under Investigation":
        return <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[10px] font-semibold">Under Investigation</span>;
      case "Action Plan Approved":
        return <span className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[10px] font-semibold">Action Plan Approved</span>;
      case "In Progress":
        return <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-semibold">In Progress</span>;
      case "Resolved":
        return <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold">Resolved</span>;
      case "Verified & Closed":
        return <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-semibold">Verified & Closed</span>;
      case "Reopened":
        return <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-semibold">Reopened (Failed Fix)</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full bg-slate-700 text-slate-300 text-[10px] font-semibold">{status}</span>;
    }
  };

  const getPriorityBadge = (priority?: string) => {
    switch (priority) {
      case "Critical":
        return <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold text-[10px]">CRITICAL</span>;
      case "High":
        return <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-medium text-[10px]">High</span>;
      case "Medium":
        return <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-medium text-[10px]">Medium</span>;
      default:
        return <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]">Normal</span>;
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by ID, keyword, symptom, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs text-slate-300 rounded-xl px-3 py-2 focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Technical Issues">Technical Issues</option>
            <option value="Administration">Administration</option>
            <option value="Financial Issues">Financial Issues</option>
            <option value="Academic Issues">Academic Issues</option>
            <option value="Healthcare Services">Healthcare Services</option>
            <option value="Employee-Related">Employee-Related</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs text-slate-300 rounded-xl px-3 py-2 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Submitted">Submitted</option>
            <option value="Under Investigation">Under Investigation</option>
            <option value="Action Plan Approved">Action Plan Approved</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Verified & Closed">Verified & Closed</option>
            <option value="Reopened">Reopened</option>
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs text-slate-300 rounded-xl px-3 py-2 focus:outline-none"
          >
            <option value="All">All Priorities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
          </select>
        </div>
      </div>

      {/* Grievance Cards List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
            No grievances found matching the current filters.
          </div>
        ) : (
          filtered.map((c) => (
            <div
              key={c.complaint_id}
              className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 p-5 rounded-2xl shadow-sm transition-all hover:shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-indigo-400">
                    {c.complaint_id}
                  </span>
                  {getStatusBadge(c.status)}
                  {getPriorityBadge(c.priority)}
                  {c.repeat_risk_tier && (
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center space-x-1 ${
                        c.repeat_risk_tier === "Critical"
                          ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                          : c.repeat_risk_tier === "High"
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                      }`}
                    >
                      <Repeat className="w-3 h-3 mr-0.5" />
                      <span>{c.repeat_risk_tier} Repeat Risk</span>
                    </span>
                  )}
                  {c.has_duplicates && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Duplicate Incident Match
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-semibold text-white hover:text-indigo-300 transition-colors cursor-pointer" onClick={() => onSelectComplaint(c.complaint_id)}>
                  {c.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2">
                  {c.description}
                </p>

                {c.root_cause_title && (
                  <div className="text-[11px] text-cyan-300/90 flex items-center space-x-1 bg-cyan-950/40 px-2.5 py-1 rounded-lg border border-cyan-800/30">
                    <span className="font-semibold text-cyan-400">Root Cause:</span>
                    <span className="truncate">{c.root_cause_title}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                  <span className="flex items-center space-x-1">
                    <Tag className="w-3 h-3 text-slate-400" />
                    <span>{c.category}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{c.location}</span>
                  </span>
                  <span>Routed: <strong className="text-slate-300">{c.routed_department || "Unassigned"}</strong></span>
                  <span>{new Date(c.created_at).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 self-end md:self-center">
                <button
                  onClick={() => onSelectComplaint(c.complaint_id)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow transition-all flex items-center space-x-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect AI Report</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
