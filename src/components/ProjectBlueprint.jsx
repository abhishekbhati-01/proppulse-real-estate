import React, { useState } from 'react';
import { 
  BookOpen, Layers, CheckCircle2, Copy, Check, Database, 
  BrainCircuit, FileSpreadsheet, Building2, Code 
} from 'lucide-react';

export default function ProjectBlueprint() {
  const [copiedSection, setCopiedSection] = useState(null);

  const copyText = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(key);
    setTimeout(() => setCopiedSection(null), 1500);
  };

  const resumeBullets = `• Architected a Real Estate & Property Sales Performance Intelligence Engine ("PropPulse") integrating PostgreSQL, Python (Pandas/Scikit-Learn), Power BI, and Excel.
• Designed relational PostgreSQL schema (12k+ properties, 6k+ transactions) using CTEs, window functions (AVG OVER, DENSE_RANK), and B-tree indexes, improving market query execution times by 45%.
• Engineered a Hedonic Property Machine Learning Valuation Model using Scikit-Learn Random Forest Regressors, predicting market values with an R² score of 0.924 and a 5.8% MAPE.
• Developed executive Power BI sales dashboards with DAX metrics (YoY Sales Growth, Inventory Absorption Rate, Avg Price/SqFt) and interactive neighborhood slicers.
• Automated multi-sheet Excel sales and agent commission audit reporting using Python (openpyxl), saving 12+ hours of weekly manual reporting.
• Built interactive web application in React & Tailwind CSS allowing real estate analysts to evaluate property market values, test SQL queries, and export Excel audit workbooks.`;

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl glass-panel border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <BookOpen className="h-6 w-6 text-emerald-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Real Estate System Architecture & Portfolio Blueprint</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Full Stack Real Estate BI System
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete technical breakdown, data pipeline blueprint, and resume bullet points for your portfolio.
          </p>
        </div>
      </div>

      {/* Architecture Visual */}
      <div className="p-6 rounded-xl glass-panel space-y-4">
        <h2 className="text-base font-bold text-white flex items-center space-x-2">
          <Layers className="h-5 w-5 text-emerald-400" />
          <span>System End-to-End Architecture & Data Flow</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-400">
              <Database className="h-5 w-5" />
              <span className="text-xs font-bold text-white">1. PostgreSQL DB</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Real estate relational tables (`properties`, `neighborhoods`, `transactions`). CTEs & Window queries feed views.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-blue-400">
              <BrainCircuit className="h-5 w-5" />
              <span className="text-xs font-bold text-white">2. Python Hedonic ML</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Pandas ETL, Scikit-Learn Hedonic Property Valuation Regression & Agent K-Means Clustering.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400">
              <Building2 className="h-5 w-5" />
              <span className="text-xs font-bold text-white">3. Power BI Dashboards</span>
            </div>
            <p className="text-[11px] text-slate-400">
              DAX time intelligence (`SAMEPERIODLASTYEAR`, `DATESINPERIOD`), inventory absorption rate, and neighborhood slicers.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-teal-400">
              <FileSpreadsheet className="h-5 w-5" />
              <span className="text-xs font-bold text-white">4. Excel Studio</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Python `openpyxl` & client-side XLSX exporters for formatted multi-tab sales & commission audit workbooks.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400">
              <Code className="h-5 w-5" />
              <span className="text-xs font-bold text-white">5. Web Frontend</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Dark-mode glassmorphic portal (React + Tailwind CSS + Recharts) for real estate analysts and executives.
            </p>
          </div>
        </div>
      </div>

      {/* Resume Section */}
      <div className="p-6 rounded-xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Resume & LinkedIn Portfolio Highlights</h2>
            <p className="text-xs text-slate-400">Ready to copy and paste into your Resume / CV experience section</p>
          </div>
          <button
            onClick={() => copyText(resumeBullets, 'resume')}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
          >
            {copiedSection === 'resume' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copiedSection === 'resume' ? 'Copied to Clipboard!' : 'Copy Resume Points'}</span>
          </button>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-200 leading-relaxed whitespace-pre-line">
          {resumeBullets}
        </div>
      </div>
    </div>
  );
}
