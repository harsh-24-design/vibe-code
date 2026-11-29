"use client";

import React, { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { DashboardOverview } from "../components/DashboardOverview";
import { GrievanceForm } from "../components/GrievanceForm";
import { GrievanceExplorer } from "../components/GrievanceExplorer";
import { IntelligenceDetailModal } from "../components/IntelligenceDetailModal";
import { NetworkGraph } from "../components/NetworkGraph";
import { WhatIfSimulator } from "../components/WhatIfSimulator";
import { 
  Complaint, 
  IntelligenceReport, 
  AnalyticsOverview 
} from "../types";
import { 
  fetchAnalytics, 
  fetchComplaints, 
  fetchComplaintDetails 
} from "../services/api";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [activeRole, setActiveRole] = useState<string>("super_admin");
  const [analytics, setAnalytics] = useState<AnalyticsOverview | null>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  
  // Modal state
  const [activeComplaint, setActiveComplaint] = useState<Complaint | null>(null);
  const [activeIntelligence, setActiveIntelligence] = useState<IntelligenceReport | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load initial data
  const loadData = async () => {
    try {
      const [anData, compData] = await Promise.all([
        fetchAnalytics(),
        fetchComplaints(),
      ]);
      setAnalytics(anData);
      setComplaints(compData);
    } catch (e) {
      console.error("Failed to load initial data", e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenComplaint = async (id: string) => {
    try {
      const { complaint, intelligence } = await fetchComplaintDetails(id);
      setActiveComplaint(complaint);
      setActiveIntelligence(intelligence);
      setIsModalOpen(true);
    } catch (e) {
      alert("Error loading complaint details");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeRole={activeRole}
        setActiveRole={setActiveRole}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "overview" && (
          <DashboardOverview
            analytics={analytics}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onNavigateToTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === "lodge" && (
          <GrievanceForm
            onComplaintSubmitted={loadData}
            onViewComplaint={handleOpenComplaint}
          />
        )}

        {activeTab === "explorer" && (
          <GrievanceExplorer
            complaints={complaints}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onSelectComplaint={handleOpenComplaint}
          />
        )}

        {activeTab === "graph" && <NetworkGraph />}

        {activeTab === "simulator" && <WhatIfSimulator />}
      </main>

      {/* Intelligence & Root Cause Detail Modal */}
      {isModalOpen && (
        <IntelligenceDetailModal
          complaint={activeComplaint}
          intelligence={activeIntelligence}
          activeRole={activeRole}
          onClose={() => setIsModalOpen(false)}
          onRefresh={loadData}
        />
      )}
    </div>
  );
}
