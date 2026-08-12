import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ExecutiveDashboard from './components/ExecutiveDashboard';
import PythonValuationStudio from './components/PythonValuationStudio';
import PostgresSqlSandbox from './components/PostgresSqlSandbox';
import ExcelExportStudio from './components/ExcelExportStudio';
import ProjectBlueprint from './components/ProjectBlueprint';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-white">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {activeTab === 'dashboard' && <ExecutiveDashboard />}
        {activeTab === 'ml-studio' && <PythonValuationStudio />}
        {activeTab === 'sql-sandbox' && <PostgresSqlSandbox />}
        {activeTab === 'excel-studio' && <ExcelExportStudio />}
        {activeTab === 'blueprint' && <ProjectBlueprint />}
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-300">PropPulse Real Estate Analytics</span>
            <span>• Full Stack Intelligence Engine</span>
          </div>
          <p className="text-slate-400">
            Powered by PostgreSQL, Python (Pandas/Scikit-Learn/Openpyxl), Power BI DAX, Excel & React
          </p>
        </div>
      </footer>
    </div>
  );
}
