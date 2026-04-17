import React from 'react';
import { Activity, AlertOctagon, CheckCircle2 } from 'lucide-react';

const ReviewTable = ({ reviews }) => {
  if (reviews.length === 0) {
    return (
      <div className="glass p-6 rounded-2xl h-full min-h-[300px] flex flex-col items-center justify-center text-white/40 border border-dashed border-white/10">
        <Activity size={32} className="mb-4 opacity-50" />
        <p>No reviews analyzed yet.</p>
        <p className="text-xs mt-2">Submit text to generate Review DNA</p>
      </div>
    );
  }

  const getRiskBadge = (level) => {
    switch (level) {
      case 'HIGH':
        return <span className="px-2.5 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-full text-xs font-medium flex items-center gap-1 w-max"><AlertOctagon size={12}/> High</span>;
      case 'MEDIUM':
        return <span className="px-2.5 py-1 bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 rounded-full text-xs font-medium w-max">Medium</span>;
      default:
        return <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-medium flex items-center gap-1 w-max"><CheckCircle2 size={12}/> Low</span>;
    }
  };

  const getTrustColor = (score) => {
    if (score > 80) return "text-emerald-400";
    if (score > 50) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="glass rounded-2xl overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <h2 className="text-lg font-medium">Review DNA Results</h2>
        <span className="text-xs font-mono text-white/50 bg-black/40 px-3 py-1 rounded-full">LIVE</span>
      </div>
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="text-xs text-white/40 bg-black/20">
            <tr>
              <th className="px-6 py-4 font-medium">Raw Text</th>
              <th className="px-6 py-4 font-medium">Emotion</th>
              <th className="px-6 py-4 font-medium">AI Prob</th>
              <th className="px-6 py-4 font-medium">Trust Score</th>
              <th className="px-6 py-4 font-medium">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {reviews.map((r, idx) => (
              <tr key={r._id || idx} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4">
                  <div className="max-w-[250px] truncate text-white/80" title={r.original_text}>
                    {r.original_text}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-white/70">{r.intelligence.primary_emotion}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-12 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-purple-500" 
                        style={{ width: `${Math.max(5, r.intelligence.fake_probability * 100)}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-white/50">{(r.intelligence.fake_probability * 100).toFixed(0)}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`font-mono font-medium ${getTrustColor(r.intelligence.trust_score)}`}>
                    {r.intelligence.trust_score}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {getRiskBadge(r.intelligence.risk_level)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReviewTable;
