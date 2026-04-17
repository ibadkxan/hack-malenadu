import React, { useState } from 'react';
import Upload from '../components/Upload';
import ReviewTable from '../components/ReviewTable';
import { LayoutDashboard, BarChart3, AlertTriangle, Fingerprint } from 'lucide-react';

const Seller = () => {
  const [reviews, setReviews] = useState([]);
  const [metrics, setMetrics] = useState({
    avgTrust: 0,
    highRisk: 0,
    total: 0
  });

  const handleReviewsProcessed = (data) => {
    setReviews(prev => [...data, ...prev]);
    // Calculate simple metrics for dashboard
    const newTotal = metrics.total + data.length;
    const newHighRisk = metrics.highRisk + data.filter(r => r.intelligence.risk_level === 'HIGH').length;
    
    // Very simple rolling average for demo purposes
    const allTrust = data.reduce((acc, r) => acc + r.intelligence.trust_score, 0);
    const newAvgTrust = metrics.total === 0 ? Math.round(allTrust / data.length) : Math.round(((metrics.avgTrust * metrics.total) + allTrust) / newTotal);
    
    setMetrics({
      total: newTotal,
      highRisk: newHighRisk,
      avgTrust: newAvgTrust || 0
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <header className="flex items-center justify-between py-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
            <Fingerprint className="text-emerald-400" size={24} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-white/90">Review Intelligence</h1>
        </div>
        <nav className="flex items-center gap-6 text-sm font-medium text-white/60">
          <span className="text-white hover:text-white/80 cursor-pointer transition-colors">Overview</span>
          <span className="hover:text-white/80 cursor-pointer transition-colors">Integrations</span>
          <span className="hover:text-white/80 cursor-pointer transition-colors">Settings</span>
        </nav>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl flex flex-col gap-2 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-2 text-white/60 text-sm font-medium">
            <LayoutDashboard size={16} /> Total Analyzed
          </div>
          <div className="text-4xl font-bold tracking-tight">{metrics.total}</div>
        </div>
        
        <div className="glass p-6 rounded-2xl flex flex-col gap-2 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-2 text-white/60 text-sm font-medium">
            <BarChart3 size={16} /> Average Trust Score
          </div>
          <div className="text-4xl font-bold tracking-tight flex items-baseline gap-1">
            {metrics.avgTrust} <span className="text-lg text-white/40">/ 100</span>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl flex flex-col gap-2 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-2 text-white/60 text-sm font-medium">
            <AlertTriangle size={16} className={metrics.highRisk > 0 ? "text-red-400" : ""} /> High Risk Flags
          </div>
          <div className="text-4xl font-bold tracking-tight">{metrics.highRisk}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="lg:col-span-1">
          <Upload onProcessed={handleReviewsProcessed} />
        </div>
        
        {/* Table Section */}
        <div className="lg:col-span-2">
          <ReviewTable reviews={reviews} />
        </div>
      </div>
    </div>
  );
};

export default Seller;
