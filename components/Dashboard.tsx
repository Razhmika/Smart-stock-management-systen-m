
import React, { useState } from 'react';
import { Material, VendorOrder } from '../types';
import { analyzeStock } from '../services/geminiService';

interface DashboardProps {
  materials: Material[];
  orders: VendorOrder[];
}

const Dashboard: React.FC<DashboardProps> = ({ materials, orders }) => {
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const totalRaw = materials.reduce((acc, m) => acc + m.raw, 0);
  const totalProcess = materials.reduce((acc, m) => acc + m.process, 0);
  const totalFinished = materials.reduce((acc, m) => acc + m.finished, 0);

  const handleRunAnalysis = async () => {
    setLoading(true);
    const result = await analyzeStock(materials);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
          <h3 className="text-blue-600 font-semibold mb-1 uppercase tracking-wider text-xs">Raw Stock</h3>
          <p className="text-4xl font-bold text-blue-900">{totalRaw}</p>
          <p className="text-blue-500 text-sm mt-2">Units in inventory</p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-6">
          <h3 className="text-amber-600 font-semibold mb-1 uppercase tracking-wider text-xs">In Process</h3>
          <p className="text-4xl font-bold text-amber-900">{totalProcess}</p>
          <p className="text-amber-500 text-sm mt-2">Currently on floor</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6">
          <h3 className="text-emerald-600 font-semibold mb-1 uppercase tracking-wider text-xs">Finished</h3>
          <p className="text-4xl font-bold text-emerald-900">{totalFinished}</p>
          <p className="text-emerald-500 text-sm mt-2">Ready for shipment</p>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold mb-1">AI Inventory Analyst</h2>
              <p className="text-slate-400 text-sm">Get insights and recommendations using Gemini AI</p>
            </div>
            <button 
              onClick={handleRunAnalysis}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              {loading ? 'Analyzing...' : 'Run Analysis'}
            </button>
          </div>

          {analysis ? (
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700 text-slate-200">
              <div className="prose prose-invert max-w-none">
                {analysis.split('\n').map((line, i) => (
                  <p key={i} className="mb-2">{line}</p>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 border-2 border-dashed border-slate-700 rounded-lg">
              <p className="text-slate-500">Click the button above to generate an intelligent stock summary.</p>
            </div>
          )}
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-3xl -mr-32 -mt-32"></div>
      </div>
    </div>
  );
};

export default Dashboard;
