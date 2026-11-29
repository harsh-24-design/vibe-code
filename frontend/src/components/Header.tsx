"use client";

import React from "react";
import { 
  ShieldCheck, 
  BrainCircuit, 
  BarChart3, 
  FilePlus2, 
  Layers, 
  Share2, 
  SlidersHorizontal,
  UserCheck
} from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeRole: string;
  setActiveRole: (role: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  activeRole,
  setActiveRole,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-xl">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-xl shadow-md flex items-center justify-center">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
                AegisGrievance AI
              </span>
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Multi-Agent v1.0
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Root-Cause Intelligence & Repeat-Complaint Prevention Engine
            </p>
          </div>
        </div>

        {/* Role Selector & System Health */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>FastAPI & LangGraph Engine Active</span>
          </div>

          <div className="flex items-center space-x-2 bg-slate-800/80 p-1 rounded-lg border border-slate-700">
            <UserCheck className="w-4 h-4 text-indigo-400 ml-1.5" />
            <select
              value={activeRole}
              onChange={(e) => setActiveRole(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none cursor-pointer pr-2"
            >
              <option value="student_citizen" className="bg-slate-900 text-white">Citizen / Student Portal</option>
              <option value="grievance_officer" className="bg-slate-900 text-white">Grievance Officer Portal</option>
              <option value="department_head" className="bg-slate-900 text-white">Department Head Portal</option>
              <option value="super_admin" className="bg-slate-900 text-white">Super Admin Dashboard</option>
            </select>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 flex space-x-1 overflow-x-auto py-1.5 scrollbar-none">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
            activeTab === "overview"
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Executive Overview & KPIs</span>
        </button>

        <button
          onClick={() => setActiveTab("lodge")}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
            activeTab === "lodge"
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
          }`}
        >
          <FilePlus2 className="w-4 h-4" />
          <span>Lodge Grievance (AI Pre-Check)</span>
        </button>

        <button
          onClick={() => setActiveTab("explorer")}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
            activeTab === "explorer"
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Grievance & Root-Cause Explorer</span>
        </button>

        <button
          onClick={() => setActiveTab("graph")}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
            activeTab === "graph"
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
          }`}
        >
          <Share2 className="w-4 h-4" />
          <span>Relationship Knowledge Graph</span>
        </button>

        <button
          onClick={() => setActiveTab("simulator")}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
            activeTab === "simulator"
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>What-If Simulation Sandbox</span>
        </button>
      </div>
    </header>
  );
};
