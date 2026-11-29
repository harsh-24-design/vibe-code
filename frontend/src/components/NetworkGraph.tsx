"use client";

import React, { useState, useEffect } from "react";
import { Share2, Info, Filter, RefreshCw, ZoomIn, ZoomOut } from "lucide-react";
import { GraphData } from "../types";
import { fetchRelationshipGraph } from "../services/api";

export const NetworkGraph: React.FC = () => {
  const [data, setData] = useState<GraphData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [filterGroup, setFilterGroup] = useState<string>("all");

  const loadGraph = async () => {
    setLoading(true);
    try {
      const graphData = await fetchRelationshipGraph();
      setData(graphData);
    } catch (e) {
      console.error("Graph error", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGraph();
  }, []);

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center p-16 text-slate-400">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mr-3"></div>
        Generating Knowledge Relationship Graph...
      </div>
    );
  }

  // Filter nodes based on selected group
  const filteredNodes = data.nodes.filter(
    (n) => filterGroup === "all" || n.group === filterGroup
  );

  const getNodeColor = (group: string) => {
    switch (group) {
      case "complaint":
        return "#3b82f6"; // blue
      case "root_cause":
        return "#f43f5e"; // rose
      case "department":
        return "#a855f7"; // purple
      case "preventive_action":
        return "#10b981"; // emerald
      default:
        return "#94a3b8";
    }
  };

  // Simple clean circular/layered layout positioning
  const width = 800;
  const height = 520;
  const centerX = width / 2;
  const centerY = height / 2;

  const positions: { [key: string]: { x: number; y: number } } = {};
  filteredNodes.forEach((node, i) => {
    let radius = 170;
    if (node.group === "department") radius = 80;
    if (node.group === "root_cause") radius = 140;
    if (node.group === "preventive_action") radius = 210;
    if (node.group === "complaint") radius = 230;

    const angle = (i / filteredNodes.length) * 2 * Math.PI;
    positions[node.id] = {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-white flex items-center space-x-2">
            <Share2 className="w-5 h-5 text-indigo-400" />
            <span>Complaint-Root-Cause-Department Relationship Graph</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Visualizes causal and structural dependencies across grievances, failure root causes, assigned departments, and implemented preventive measures.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={filterGroup}
            onChange={(e) => setFilterGroup(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs text-slate-300 rounded-xl px-3 py-1.5 focus:outline-none"
          >
            <option value="all">All Node Types</option>
            <option value="complaint">Complaints</option>
            <option value="root_cause">Root Causes</option>
            <option value="department">Departments</option>
            <option value="preventive_action">Preventive Policies</option>
          </select>

          <button
            onClick={loadGraph}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Graph Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-slate-950 border border-slate-800 rounded-3xl p-4 overflow-hidden relative shadow-inner">
          {/* Legend */}
          <div className="absolute top-4 left-4 z-10 bg-slate-900/90 backdrop-blur border border-slate-800 p-2.5 rounded-xl text-[11px] space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
              <span className="text-slate-300">Complaint Node</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              <span className="text-slate-300">Root Cause Hypothesis</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
              <span className="text-slate-300">Department Node</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="text-slate-300">Preventive Action</span>
            </div>
          </div>

          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[520px]">
            {/* Draw Links */}
            {data.links.map((link, idx) => {
              const src = positions[link.source];
              const tgt = positions[link.target];
              if (!src || !tgt) return null;

              return (
                <line
                  key={idx}
                  x1={src.x}
                  y1={src.y}
                  x2={tgt.x}
                  y2={tgt.y}
                  stroke="#334155"
                  strokeWidth="1.2"
                  strokeDasharray={link.relationship === "IMPLEMENTS_POLICY" ? "4,4" : undefined}
                  opacity="0.6"
                />
              );
            })}

            {/* Draw Nodes */}
            {filteredNodes.map((node) => {
              const pos = positions[node.id];
              if (!pos) return null;
              const isSelected = selectedNode?.id === node.id;

              return (
                <g
                  key={node.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => setSelectedNode(node)}
                  className="cursor-pointer"
                >
                  <circle
                    r={isSelected ? node.size + 4 : node.size}
                    fill={getNodeColor(node.group)}
                    stroke={isSelected ? "#ffffff" : "#0f172a"}
                    strokeWidth={isSelected ? 3 : 2}
                    className="transition-all hover:opacity-90 shadow-md"
                  />
                  <text
                    dy={node.size + 14}
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="10"
                    fontWeight="500"
                    className="pointer-events-none select-none"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Details Pane */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-white">
            <Info className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-bold">Node Intelligence Details</h3>
          </div>

          {selectedNode ? (
            <div className="space-y-3">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                  {selectedNode.group.replace("_", " ")}
                </span>
                <h4 className="text-xs font-bold text-white">{selectedNode.label}</h4>
                <p className="text-[11px] text-slate-300 mt-1">{selectedNode.details}</p>
              </div>

              <div className="text-[11px] text-slate-400 space-y-1">
                <p>Node Identifier: <code className="text-slate-200">{selectedNode.id}</code></p>
                <p>Knowledge Cluster Size: {selectedNode.size}</p>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Connected Graph Relations:
                </span>
                <div className="space-y-1 text-[11px]">
                  {data.links
                    .filter((l) => l.source === selectedNode.id || l.target === selectedNode.id)
                    .slice(0, 6)
                    .map((l, i) => (
                      <div key={i} className="p-1.5 rounded bg-slate-800/60 flex items-center justify-between text-slate-300">
                        <span className="font-mono text-[10px] text-indigo-300">{l.relationship}</span>
                        <span className="truncate max-w-[120px] text-[10px] text-slate-400">
                          {l.source === selectedNode.id ? l.target : l.source}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs">
              Click on any graph node to inspect its causal relationships, root-cause links, and policy ties.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
