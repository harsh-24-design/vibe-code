"use client";

import React from "react";
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Repeat, 
  TrendingUp, 
  MapPin, 
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import { AnalyticsOverview } from "../types";

interface DashboardOverviewProps {
  analytics: AnalyticsOverview | null;
  onSelectCategory: (cat: string) => void;
  onNavigateToTab: (tab: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  analytics,
  onSelectCategory,
  onNavigateToTab,
}) => {
  if (!analytics) {
    return (
      <div className="flex items-center justify-center p-12 text-slate-400">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mr-3"></div>
        Loading Intelligence Dashboard...
      </div>
    );
  }

  const {
    total_complaints,
    pending_complaints,
    resolved_complaints,
    critical_complaints,
    repeat_complaint_rate_pct,
    average_resolution_hours,
    category_distribution,
    department_performance,
    repeat_risk_distribution,
    recent_hotspots,
  } = analytics;

  return (
    <div className="space-y-6">
      {/* Strategic Callout Banner */}
      <div className="p-4 bg-gradient-to-r from-indigo-950/80 via-slate-900 to-cyan-950/60 rounded-2xl border border-indigo-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/30 text-indigo-400">
            <Repeat className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">
              Preventing Repeat Grievances Through Root-Cause Elimination
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Traditional systems record complaints. AegisGrievance discovers the hidden causal drivers behind recurring failures and recommends permanent systemic interventions.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigateToTab("simulator")}
          className="whitespace-nowrap px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md flex items-center space-x-1.5 transition-all"
        >
          <span>Run What-If Simulation</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Complaints */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Total Grievances</span>
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-white">{total_complaints}</span>
            <span className="text-xs text-slate-400">logged records</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-2">
            <span>Pending: <strong className="text-amber-400">{pending_complaints}</strong></span>
            <span>Resolved: <strong className="text-emerald-400">{resolved_complaints}</strong></span>
          </div>
        </div>

        {/* Repeat Complaint Rate */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Repeat Complaint Rate</span>
            <div className="p-2 bg-rose-500/10 rounded-lg text-rose-400">
              <Repeat className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-rose-400">{repeat_complaint_rate_pct}%</span>
            <span className="text-xs text-rose-300 font-medium bg-rose-500/10 px-1.5 py-0.5 rounded">
              Recurrence Alert
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-400 border-t border-slate-800 pt-2 flex items-center justify-between">
            <span>Critical Repeat Risk:</span>
            <span className="text-rose-400 font-semibold">{repeat_risk_distribution.Critical} cases</span>
          </div>
        </div>

        {/* Critical & Urgent Cases */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Critical Priority Cases</span>
            <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-amber-400">{critical_complaints}</span>
            <span className="text-xs text-slate-400">immediate attention</span>
          </div>
          <div className="mt-3 text-xs text-slate-400 border-t border-slate-800 pt-2 flex items-center justify-between">
            <span>Auto-Escalated:</span>
            <span className="text-amber-300 font-semibold">{critical_complaints} routed to heads</span>
          </div>
        </div>

        {/* Mean Time To Resolution */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Avg Resolution Speed</span>
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-white">{average_resolution_hours}</span>
            <span className="text-xs text-slate-400">hours average</span>
          </div>
          <div className="mt-3 text-xs text-slate-400 border-t border-slate-800 pt-2 flex items-center justify-between">
            <span>Service Charter:</span>
            <span className="text-emerald-400 font-semibold">92% within SLA</span>
          </div>
        </div>
      </div>

      {/* Main Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Breakdown & Repeat Vulnerability */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
                <span>Grievance Domain Distribution</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Click any category to filter grievances</p>
            </div>
            <span className="text-xs text-indigo-400 font-medium">{category_distribution.length} Domains Active</span>
          </div>

          <div className="space-y-3.5">
            {category_distribution.map((cat, idx) => {
              const maxCount = Math.max(...category_distribution.map((c) => c.count), 1);
              const percentage = Math.round((cat.count / maxCount) * 100);
              return (
                <div 
                  key={cat.name} 
                  onClick={() => {
                    onSelectCategory(cat.name);
                    onNavigateToTab("explorer");
                  }}
                  className="cursor-pointer group hover:bg-slate-800/40 p-2 rounded-xl transition-all"
                >
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="font-medium text-slate-200 group-hover:text-indigo-300 transition-colors">
                      {cat.name}
                    </span>
                    <span className="text-slate-400 font-semibold">
                      {cat.count} grievances ({Math.round((cat.count / total_complaints) * 100)}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-500 ${
                        idx === 0
                          ? "bg-gradient-to-r from-indigo-500 to-cyan-400"
                          : idx === 1
                          ? "bg-gradient-to-r from-blue-500 to-indigo-500"
                          : "bg-slate-600"
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Repeat Risk Tier Gauge & Hotspots */}
        <div className="space-y-6">
          {/* Repeat Risk Index */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>AI Repeat Risk Distribution</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Bayesian likelihood of complaints recurring if quick-fix applied:
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30">
                <span className="text-[11px] font-semibold text-rose-300 block">Critical Risk</span>
                <span className="text-xl font-bold text-rose-400">{repeat_risk_distribution.Critical}</span>
                <span className="text-[10px] text-rose-300/70 block mt-0.5">&gt; 80% repeat prob.</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <span className="text-[11px] font-semibold text-amber-300 block">High Risk</span>
                <span className="text-xl font-bold text-amber-400">{repeat_risk_distribution.High}</span>
                <span className="text-[10px] text-amber-300/70 block mt-0.5">65-80% repeat prob.</span>
              </div>
              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30">
                <span className="text-[11px] font-semibold text-blue-300 block">Medium Risk</span>
                <span className="text-xl font-bold text-blue-400">{repeat_risk_distribution.Medium}</span>
                <span className="text-[10px] text-blue-300/70 block mt-0.5">40-65% repeat prob.</span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <span className="text-[11px] font-semibold text-emerald-300 block">Low Risk</span>
                <span className="text-xl font-bold text-emerald-400">{repeat_risk_distribution.Low}</span>
                <span className="text-[10px] text-emerald-300/70 block mt-0.5">&lt; 40% repeat prob.</span>
              </div>
            </div>
          </div>

          {/* Location Hotspots */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-white flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-indigo-400" />
              <span>Recurrence Hotspots</span>
            </h3>
            <div className="mt-3 space-y-2.5">
              {recent_hotspots.map((h, i) => (
                <div key={i} className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-800/40">
                  <span className="text-slate-300 font-medium truncate max-w-[200px]">
                    {h.location}
                  </span>
                  <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 font-semibold rounded-full border border-indigo-500/30">
                    {h.complaint_count} reports
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Department Performance & Repeat Risk Matrix */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Departmental Accountability & Prevention Matrix</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Tracks resolution rates vs. residual repeat vulnerability per organizational unit
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-800/50 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3 px-4 font-semibold">Department Unit</th>
                <th className="py-3 px-4 font-semibold">Total Assigned</th>
                <th className="py-3 px-4 font-semibold">Resolved</th>
                <th className="py-3 px-4 font-semibold">Resolution Rate</th>
                <th className="py-3 px-4 font-semibold">Repeat Vulnerability Index</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {department_performance.map((dept) => (
                <tr key={dept.department} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 font-medium text-white">{dept.department}</td>
                  <td className="py-3 px-4">{dept.total_grievances}</td>
                  <td className="py-3 px-4 text-emerald-400 font-semibold">{dept.resolved_count}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-emerald-500 h-1.5 rounded-full"
                          style={{ width: `${dept.resolution_rate_pct}%` }}
                        ></div>
                      </div>
                      <span className="font-semibold">{dept.resolution_rate_pct}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full font-medium ${
                        dept.repeat_risk_index > 0.6
                          ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                          : dept.repeat_risk_index > 0.3
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      }`}
                    >
                      {dept.repeat_risk_index > 0.6 ? "High Recurrence Risk" : dept.repeat_risk_index > 0.3 ? "Moderate Recurrence" : "Low Risk"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
