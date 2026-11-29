"use client";

import React, { useState, useEffect } from "react";
import { 
  Send, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle, 
  Eye, 
  MapPin, 
  Tag, 
  UserX,
  FileCheck2
} from "lucide-react";
import { createComplaint, preCheckComplaint } from "../services/api";

interface GrievanceFormProps {
  onComplaintSubmitted: () => void;
  onViewComplaint: (id: string) => void;
}

export const GrievanceForm: React.FC<GrievanceFormProps> = ({
  onComplaintSubmitted,
  onViewComplaint,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("Hostel 3, 2nd Floor, Wing B");
  const [category, setCategory] = useState("Infrastructure");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);

  // AI Pre-check state
  const [preCheck, setPreCheck] = useState<any>(null);
  const [checking, setChecking] = useState(false);

  // Debounced AI precheck
  useEffect(() => {
    if (title.trim().length < 5) {
      setPreCheck(null);
      return;
    }

    const timer = setTimeout(async () => {
      setChecking(true);
      try {
        const result = await preCheckComplaint({ title, description });
        setPreCheck(result);
        if (result?.predicted_category) {
          setCategory(result.predicted_category);
        }
      } catch (err) {
        console.error("Pre-check failed", err);
      } finally {
        setChecking(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [title, description]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    setSubmitting(true);
    try {
      const res = await createComplaint({
        title,
        description,
        location,
        category,
        is_anonymous: isAnonymous,
      });
      setSuccessId(res.complaint_id);
      setTitle("");
      setDescription("");
      onComplaintSubmitted();
    } catch (err) {
      alert("Error submitting complaint");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Introduction Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span>AI-Assisted Grievance Registration</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Our Multi-Agent Intelligence Engine automatically classifies your request, runs semantic duplicate detection against existing issues, and immediately performs root cause hypothesis generation.
            </p>
          </div>
          <span className="text-[11px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-3 py-1 rounded-full">
            Real-Time Semantic Triage Active
          </span>
        </div>
      </div>

      {successId && (
        <div className="p-4 bg-emerald-950/80 border border-emerald-500/40 rounded-2xl flex items-center justify-between text-emerald-200">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold">
                Grievance Registered Successfully as <span className="font-mono text-white underline">{successId}</span>
              </p>
              <p className="text-[11px] text-emerald-300/80">
                AI Orchestrator has classified the issue and dispatched root-cause investigation tasks to the departmental queue.
              </p>
            </div>
          </div>
          <button
            onClick={() => onViewComplaint(successId)}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow transition-all flex items-center space-x-1"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Inspect Intelligence</span>
          </button>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Grievance Title / Problem Summary *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Wi-Fi AP repeatedly disconnecting in Library Hall or Water leakage in 2nd floor bathroom"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
        </div>

        {/* Real-Time Duplicate Warning Alert */}
        {preCheck?.duplicates && preCheck.duplicates.length > 0 && (
          <div className="p-4 bg-amber-950/60 border border-amber-500/40 rounded-xl space-y-2">
            <div className="flex items-center space-x-2 text-amber-300 text-xs font-semibold">
              <AlertTriangle className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Potential Duplicate Incident Detected!</span>
            </div>
            <p className="text-[11px] text-amber-200/80">
              Our semantic matching found existing grievances with overlapping symptoms. To prevent duplicate backlog, you can attach your observation to an existing ticket or proceed with submission:
            </p>
            <div className="space-y-1.5 mt-2">
              {preCheck.duplicates.map((dup: any) => (
                <div
                  key={dup.complaint_id}
                  onClick={() => onViewComplaint(dup.complaint_id)}
                  className="flex items-center justify-between p-2 rounded-lg bg-amber-900/30 hover:bg-amber-900/50 cursor-pointer border border-amber-600/20 text-xs text-slate-200 transition-all"
                >
                  <div className="flex items-center space-x-2 truncate">
                    <span className="font-mono text-[10px] text-amber-400 font-semibold">{dup.complaint_id}</span>
                    <span className="truncate">{dup.title}</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-medium">
                    {Math.round(dup.similarity_score * 100)}% match
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Assisted Category & Urgency Preview */}
        {preCheck?.predicted_category && (
          <div className="p-3 bg-slate-800/60 border border-indigo-500/30 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-slate-300">
                AI Category Detection: <strong className="text-white">{preCheck.predicted_category}</strong> ({Math.round(preCheck.confidence * 100)}% confidence)
              </span>
            </div>
            {preCheck.urgency_detected && (
              <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-semibold border border-rose-500/30">
                Urgency Markers Detected
              </span>
            )}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Detailed Description & Symptoms *
          </label>
          <textarea
            required
            rows={4}
            placeholder="Describe the exact issue, frequency of occurrence, any previous quick-fixes attempted, and impact on operations..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 rounded-xl p-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span>Location / Asset Identifier</span>
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center space-x-1">
              <Tag className="w-3.5 h-3.5 text-indigo-400" />
              <span>Category (Auto-Assigned or Manual)</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="Infrastructure">Infrastructure</option>
              <option value="Technical Issues">Technical Issues</option>
              <option value="Administration">Administration</option>
              <option value="Financial Issues">Financial Issues</option>
              <option value="Academic Issues">Academic Issues</option>
              <option value="Healthcare Services">Healthcare Services</option>
              <option value="Employee-Related">Employee-Related</option>
              <option value="Public Services">Public Services</option>
            </select>
          </div>
        </div>

        {/* Anonymous Submission & Verification */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <label className="flex items-center space-x-2 text-xs text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="flex items-center space-x-1">
              <UserX className="w-3.5 h-3.5 text-slate-400" />
              <span>Submit Anonymously (Identity Protected)</span>
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-xs rounded-xl shadow-lg flex items-center space-x-2 transition-all disabled:opacity-50"
          >
            {submitting ? (
              <span>Running Multi-Agent Orchestration...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Grievance to AI Engine</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
