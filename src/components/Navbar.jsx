import React from 'react';
import { Home, Building2, Calculator, Database, FileSpreadsheet, BookOpen, Activity, Cpu } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Executive Sales View (Power BI)', icon: Building2 },
    { id: 'ml-studio', label: 'Python Hedonic ML Valuation', icon: Calculator },
    { id: 'sql-sandbox', label: 'PostgreSQL Real Estate Sandbox', icon: Database },
    { id: 'excel-studio', label: 'Real Estate Excel Studio', icon: FileSpreadsheet },
    { id: 'blueprint', label: 'Project Architecture & Blueprint', icon: BookOpen },
  ];

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-600 rounded-xl shadow-lg shadow-emerald-500/20">
              <Home className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-emerald-400 bg-clip-text text-transparent">
                  PropPulse
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Real Estate BI
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Property Sales Intelligence Engine</p>
            </div>
          </div>

          {/* Status */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>PostgreSQL: Connected</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
              <Cpu className="h-3.5 w-3.5" />
              <span>Hedonic ML Model: Active</span>
            </div>
          </div>
        </div>

        {/* Nav Tabs */}
        <nav className="flex space-x-1 overflow-x-auto pb-2 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/25'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
