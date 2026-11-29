"use client";

import React, { useState } from "react";
import { 
  X, 
  BrainCircuit, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Workflow, 
  HelpCircle, 
  Sparkles, 
  Sliders, 
  Wrench,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Repeat,
  FileCheck,
  Send
} from "lucide-react";
import { Complaint, IntelligenceReport } from "../types";
import { updateComplaintStatus, submitActionPlan, verifyResolution } from "../services/api";

interface IntelligenceDetailModalProps {
  complaint: Complaint | null;
  intelligence: IntelligenceReport | null;
  activeRole: string;
  onClose: () => void;
  onRefresh: () => void;
}

export const IntelligenceDetailModal: React.FC<IntelligenceDetailModalProps> = ({
  complaint,
  intelligence,
  activeRole,
  onClose,
  onRefresh,
}) => {
  const [activeTab, setActiveTab] = useState<"root_cause" | "trace" | "xai" | "action">("root_cause");

  // Officer action form state
  const [actionTaken, setActionTaken] = useState("");
  const [preventiveMeasure, setPreventiveMeasure] = useState("");
  const [markResolved, setMarkResolved] = useState(true);
  const [submittingAction, setSubmittingAction] = useState(false);

  // Citizen verification state
  const [verifyRating, setVerifyRating] = useState(4);
  const [verifyNotes, setVerifyNotes] = useState("");
  const [submittingVerify, setSubmittingVerify] = useState(false);

  if (!complaint) return null;

  const handleActionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingAction(true);
    try {
      await submitActionPlan(complaint.complaint_id, {
        action_taken: actionTaken,
        preventive_measure: preventiveMeasure,
        mark_resolved: markResolved,
      });
      alert("Department Action Plan and Preventive Measure recorded successfully!");
      onRefresh();
      onClose();
    } catch (err) {
      alert("Failed to submit action plan");
    } finally {
      setSubmittingAction(false);
    }
  };

  const handleVerifySubmit = async (isSatisfactory: boolean) => {
    setSubmittingVerify(true);
    try {
      await verifyResolution(complaint.complaint_id, {
        is_satisfactory: isSatisfactory,
        feedback_notes: verifyNotes || (isSatisfactory ? "Resolution confirmed satisfactory" : "Problem still persists"),
        rating: verifyRating,
      });
      alert(isSatisfactory ? "Resolution verified and complaint closed!" : "Grievance marked as REOPENED due to recurring failure.");
      onRefresh();
      onClose();
    } catch (err) {
      alert("Failed to record verification");
    } finally {
      setSubmittingVerify(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-sm font-bold text-indigo-400">
                {complaint.complaint_id}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold border border-slate-700">
                {complaint.category}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 font-semibold border border-emerald-500/20">
                {complaint.status}
              </span>
            </div>
            <h2 className="text-lg font-bold text-white mt-1">
              {complaint.title}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Location: <span className="text-slate-200">{complaint.location}</span> | Routed Department: <span className="text-indigo-300 font-semibold">{complaint.routed_department || "Estate & Civil Works"}</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-900/60 px-6 py-2 space-x-2">
          <button
            onClick={() => setActiveTab("root_cause")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === "root_cause"
                ? "bg-indigo-600 text-white"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            }`}
          >
            <BrainCircuit className="w-4 h-4" />
            <span>Root-Cause & Repeat Prevention</span>
          </button>

          <button
            onClick={() => setActiveTab("trace")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === "trace"
                ? "bg-indigo-600 text-white"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            }`}
          >
            <Workflow className="w-4 h-4" />
            <span>Multi-Agent Execution Trace</span>
          </button>

          <button
            onClick={() => setActiveTab("xai")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === "xai"
                ? "bg-indigo-600 text-white"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Explainable AI (XAI)</span>
          </button>

          <button
            onClick={() => setActiveTab("action")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === "action"
                ? "bg-indigo-600 text-white"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Department Action & Verification</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-300 text-xs">
          {/* TAB 1: ROOT CAUSE & PREVENTIVE INTELLIGENCE */}
          {activeTab === "root_cause" && (
            <div className="space-y-6">
              {/* Problem Description Context */}
              <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                  Citizen Grievance Description
                </span>
                <p className="text-slate-200 leading-relaxed">{complaint.description}</p>
              </div>

              {intelligence?.root_cause_analysis ? (
                <>
                  {/* Root Cause Card */}
                  <div className="p-5 bg-gradient-to-tr from-cyan-950/40 via-slate-900 to-indigo-950/40 rounded-2xl border border-cyan-500/30 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        <BrainCircuit className="w-5 h-5 text-cyan-400" />
                        <h3 className="text-sm font-bold text-white">
                          Discovered Root Cause Hypothesis
                        </h3>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30 text-[11px]">
                          {Math.round(intelligence.root_cause_analysis.confidence_score * 100)}% Causal Confidence
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-medium border border-indigo-500/30 text-[11px]">
                          {intelligence.root_cause_analysis.causal_vs_correlation}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                      <h4 className="text-sm font-bold text-cyan-300">
                        {intelligence.root_cause_analysis.cause_title}
                      </h4>
                      <p className="text-xs text-slate-300 mt-1">
                        {intelligence.root_cause_analysis.cause_description}
                      </p>
                      <div className="mt-2 text-[11px] text-slate-400">
                        <strong>Structural Failure Mode:</strong> <span className="text-slate-200">{intelligence.root_cause_analysis.failure_mode}</span>
                      </div>
                    </div>

                    {/* Evidence Points */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                        Substantiating Empirical Evidence Signals:
                      </span>
                      {intelligence.root_cause_analysis.evidence_points.map((pt, i) => (
                        <div key={i} className="flex items-start space-x-2 text-slate-300 text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Repeat Risk Gauge */}
                  <div className="p-5 bg-gradient-to-tr from-rose-950/40 via-slate-900 to-amber-950/30 rounded-2xl border border-rose-500/30 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Repeat className="w-5 h-5 text-rose-400" />
                        <h3 className="text-sm font-bold text-white">Repeat Complaint Prevention Risk</h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
                        {intelligence.repeat_risk_tier} Risk ({Math.round(intelligence.repeat_risk_score * 100)}%)
                      </span>
                    </div>

                    <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-3 bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 transition-all duration-700"
                        style={{ width: `${Math.round(intelligence.repeat_risk_score * 100)}%` }}
                      ></div>
                    </div>

                    <div className="text-xs text-rose-200/90 space-y-1 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                      <p className="font-semibold">Recurrence Assessment:</p>
                      <ul className="list-disc pl-4 space-y-0.5">
                        {intelligence.repeat_risk_factors.map((factor, idx) => (
                          <li key={idx}>{factor}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Preventive Action Recommendations */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                      <Sliders className="w-4 h-4 text-emerald-400" />
                      <span>Recommended Preventive Interventions</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {intelligence.preventive_recommendations.map((rec, i) => (
                        <div key={i} className="p-4 bg-slate-950/70 border border-slate-800 rounded-2xl space-y-2 hover:border-emerald-500/40 transition-colors">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                              {rec.preventive_type}
                            </span>
                            <span className="text-[10px] font-semibold text-slate-400">
                              Cost: <strong className="text-slate-200">{rec.estimated_cost_level}</strong>
                            </span>
                          </div>

                          <h4 className="text-xs font-bold text-white">{rec.title}</h4>
                          <p className="text-[11px] text-slate-300">{rec.description}</p>

                          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                            <span className="text-emerald-400 font-semibold">
                              ↓ {rec.projected_complaint_reduction_pct}% Projected Recurrence Drop
                            </span>
                            <span className="text-slate-400">{rec.target_department}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-8 text-center text-slate-400 bg-slate-950/40 rounded-2xl">
                  AI Multi-Agent intelligence is currently processing this complaint.
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MULTI-AGENT EXECUTION TRACE */}
          {activeTab === "trace" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">LangGraph Multi-Agent Investigation Log</h3>
                  <p className="text-xs text-slate-400">
                    Step-by-step collaborative analysis executed across specialized AI agents
                  </p>
                </div>
                <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                  {intelligence?.agent_execution_trace?.length || 0} Trace Events
                </span>
              </div>

              <div className="relative pl-6 border-l-2 border-indigo-500/30 space-y-4">
                {intelligence?.agent_execution_trace?.map((trace, idx) => (
                  <div key={idx} className="relative group">
                    <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-indigo-500 group-hover:scale-125 transition-transform"></span>
                    <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-indigo-300 text-xs">
                          {trace.agent}
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">
                          {new Date(trace.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">{trace.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: EXPLAINABLE AI (XAI) */}
          {activeTab === "xai" && (
            <div className="space-y-4">
              <div className="p-4 bg-indigo-950/30 border border-indigo-500/30 rounded-2xl space-y-2">
                <h3 className="text-sm font-bold text-indigo-300 flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>Explainability & Feature Attribution (XAI)</span>
                </h3>
                <p className="text-xs text-slate-300">
                  {intelligence?.explainable_ai?.algorithm_attribution}
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <h4 className="font-semibold text-slate-200 text-xs mb-1">
                    Classification Rationale
                  </h4>
                  <p className="text-slate-400 text-xs">
                    {intelligence?.explainable_ai?.classification_rationale}
                  </p>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <h4 className="font-semibold text-slate-200 text-xs mb-1">
                    Root Cause Diagnostic Rationale
                  </h4>
                  <p className="text-slate-400 text-xs">
                    {intelligence?.explainable_ai?.root_cause_rationale}
                  </p>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <h4 className="font-semibold text-slate-200 text-xs mb-1">
                    Repeat Risk Rationale
                  </h4>
                  <p className="text-slate-400 text-xs">
                    {intelligence?.explainable_ai?.repeat_prevention_rationale}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DEPARTMENT ACTION & CITIZEN VERIFICATION */}
          {activeTab === "action" && (
            <div className="space-y-6">
              {/* For Grievance Officers & Dept Heads */}
              <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <Wrench className="w-4 h-4 text-indigo-400" />
                    <span>Officer Action Plan & Resolution Recording</span>
                  </h3>
                  <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    Department Authority Portal
                  </span>
                </div>

                <form onSubmit={handleActionSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Action Taken (Symptom Resolution) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Cleared drainage blockage and replaced compromised elbow joint with CPVC fitting"
                      value={actionTaken}
                      onChange={(e) => setActionTaken(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Preventive Measure Implemented (Repeat Prevention) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Scheduled bi-weekly manifold pressure testing and installed automatic PRV regulator"
                      value={preventiveMeasure}
                      onChange={(e) => setPreventiveMeasure(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <label className="flex items-center space-x-2 text-xs text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={markResolved}
                        onChange={(e) => setMarkResolved(e.target.checked)}
                        className="rounded bg-slate-800 border-slate-700 text-indigo-600"
                      />
                      <span>Mark Complaint Status as Resolved (Awaiting Citizen Verification)</span>
                    </label>

                    <button
                      type="submit"
                      disabled={submittingAction}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs flex items-center space-x-1.5 shadow"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Commit Action Plan</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Citizen Resolution Verification */}
              <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <FileCheck className="w-4 h-4 text-emerald-400" />
                    <span>Citizen / Student Resolution Verification</span>
                  </h3>
                  <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    Resolution Quality Assurance
                  </span>
                </div>

                <p className="text-xs text-slate-300">
                  Has the problem been genuinely and permanently resolved without recurrence? If unsatisfactory, the grievance will be automatically reopened and escalated.
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Resolution Feedback Notes
                    </label>
                    <input
                      type="text"
                      placeholder="Provide feedback on the resolution quality..."
                      value={verifyNotes}
                      onChange={(e) => setVerifyNotes(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="flex items-center space-x-3 pt-2">
                    <button
                      onClick={() => handleVerifySubmit(true)}
                      disabled={submittingVerify}
                      className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center space-x-2 shadow transition-all"
                    >
                      <ThumbsUp className="w-4 h-4" />
                      <span>Verify & Permanently Close</span>
                    </button>

                    <button
                      onClick={() => handleVerifySubmit(false)}
                      disabled={submittingVerify}
                      className="flex-1 py-2.5 bg-rose-600/80 hover:bg-rose-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center space-x-2 shadow transition-all"
                    >
                      <ThumbsDown className="w-4 h-4" />
                      <span>Unresolved / Recurred (Reopen Ticket)</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
