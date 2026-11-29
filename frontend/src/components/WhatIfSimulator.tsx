"use client";

import React, { useState } from "react";
import { 
  SlidersHorizontal, 
  Play, 
  TrendingDown, 
  Percent, 
  DollarSign, 
  Users, 
  Sparkles,
  HelpCircle
} from "lucide-react";
import { SimulationResult } from "../types";
import { runSimulation } from "../services/api";

export const WhatIfSimulator: React.FC = () => {
  const [department, setDepartment] = useState("Estate & Civil Works");
  const [interventionCategory, setInterventionCategory] = useState("Preventive Maintenance Overhaul");
  const [maintenanceBoost, setMaintenanceBoost] = useState(40);
  const [slaReduction, setSlaReduction] = useState(12);
  const [additionalStaff, setAdditionalStaff] = useState(2);
  const [budgetIncrease, setBudgetIncrease] = useState(15);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await runSimulation({
        department,
        intervention_category: interventionCategory,
        preventive_maintenance_freq_boost: maintenanceBoost,
        vendor_sla_hours_reduction: slaReduction,
        additional_staff: additionalStaff,
        budget_increase_pct: budgetIncrease,
      });
      setResult(res);
    } catch (err) {
      alert("Simulation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Intro Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <h2 className="text-base font-bold text-white flex items-center space-x-2">
          <SlidersHorizontal className="w-5 h-5 text-indigo-400" />
          <span>What-If Policy & Resource Simulation Sandbox</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Model hypothetical operational adjustments (e.g. increasing inspection cadence, accelerating vendor SLAs, adding staff) to forecast the projected reduction in recurring grievances and calculate cost-benefit ROI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Column */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Scenario Parameters
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Target Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="Estate & Civil Works">Estate & Civil Works</option>
              <option value="IT & Systems Infrastructure">IT & Systems Infrastructure</option>
              <option value="Central Administrative Cell">Central Administrative Cell</option>
              <option value="Finance & Accounts Section">Finance & Accounts Section</option>
              <option value="Health Center & Medical Services">Health Center & Medical Services</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Intervention Strategy
            </label>
            <input
              type="text"
              value={interventionCategory}
              onChange={(e) => setInterventionCategory(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Slider 1: Maintenance Cadence */}
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Maintenance Cadence Boost:</span>
              <strong className="text-indigo-400">+{maintenanceBoost}%</strong>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={maintenanceBoost}
              onChange={(e) => setMaintenanceBoost(Number(e.target.value))}
              className="w-full accent-indigo-500"
            />
          </div>

          {/* Slider 2: Vendor SLA Reduction */}
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Vendor SLA Acceleration:</span>
              <strong className="text-cyan-400">-{slaReduction} hrs</strong>
            </div>
            <input
              type="range"
              min="0"
              max="48"
              step="2"
              value={slaReduction}
              onChange={(e) => setSlaReduction(Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          {/* Slider 3: Personnel Staff */}
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Additional Dedicated Personnel:</span>
              <strong className="text-emerald-400">+{additionalStaff} staff</strong>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={additionalStaff}
              onChange={(e) => setAdditionalStaff(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>

          {/* Slider 4: Budget Enhancement */}
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Capital Budget Enhancement:</span>
              <strong className="text-amber-400">+{budgetIncrease}%</strong>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={budgetIncrease}
              onChange={(e) => setBudgetIncrease(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>

          <button
            onClick={handleSimulate}
            disabled={loading}
            className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-all"
          >
            {loading ? (
              <span>Calculating Monte Carlo Simulation...</span>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Simulate Operational Impact</span>
              </>
            )}
          </button>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <div className="space-y-6">
              {/* Impact Summary Card */}
              <div className="p-6 bg-gradient-to-tr from-indigo-950/70 via-slate-900 to-cyan-950/60 rounded-3xl border border-indigo-500/30 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                    Simulation Projection
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {result.confidence_interval}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block">Projected Volume Drop</span>
                    <span className="text-2xl font-bold text-emerald-400">
                      -{result.projected_complaint_drop_pct}%
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1">
                      {result.current_monthly_complaints} → {result.projected_monthly_complaints} / month
                    </span>
                  </div>

                  <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block">Repeat Grievance Rate</span>
                    <span className="text-2xl font-bold text-cyan-400">
                      {result.repeat_rate_change.projected_pct}%
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1">
                      Down from {result.repeat_rate_change.current_pct}%
                    </span>
                  </div>

                  <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block">Cost-Benefit ROI</span>
                    <span className="text-2xl font-bold text-amber-400">
                      {result.cost_benefit_ratio}x
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1">
                      Prevented cost / intervention
                    </span>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs text-slate-300">
                  <strong>Intervention Synthesis:</strong> {result.intervention_summary}
                </div>
              </div>

              {/* Modeling Assumptions */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-2">
                <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Stated Mathematical Assumptions</span>
                </h4>
                <ul className="list-disc pl-4 text-[11px] text-slate-400 space-y-1">
                  {result.assumptions.map((asm, i) => (
                    <li key={i}>{asm}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="p-16 bg-slate-900/40 border border-slate-800 rounded-3xl text-center text-slate-400 space-y-3">
              <SlidersHorizontal className="w-8 h-8 text-indigo-400 mx-auto opacity-60" />
              <p className="text-xs">
                Adjust the scenario sliders on the left and click &quot;Simulate Operational Impact&quot; to compute projected recurrence reductions.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
