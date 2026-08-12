import React, { useState } from 'react';
import { 
  Building2, TrendingUp, Home, DollarSign, Clock, Layers, Code, Filter, CheckCircle2 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar 
} from 'recharts';
import { 
  kpiMetrics, monthlySalesTrends, neighborhoodPerformance, propertyTypeMix, 
  topAgents, daxRealEstateMeasures 
} from '../data/mockData';

export default function ExecutiveDashboard() {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('All');
  const [showDaxModal, setShowDaxModal] = useState(false);
  const [selectedDax, setSelectedDax] = useState(daxRealEstateMeasures[0]);

  // Filter trends based on selected neighborhood
  const filteredTrends = monthlySalesTrends.map(item => {
    let mult = 1;
    if (selectedNeighborhood === 'Waterfront Marina') mult = 0.33;
    else if (selectedNeighborhood === 'Tech Valley District') mult = 0.28;
    else if (selectedNeighborhood === 'Downtown Heights') mult = 0.21;
    else if (selectedNeighborhood === 'Suburban Hills') mult = 0.12;
    else if (selectedNeighborhood === 'Historic Old Town') mult = 0.06;

    return {
      ...item,
      volume: Math.round(item.volume * mult),
      homesSold: Math.round(item.homesSold * mult)
    };
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-4 rounded-xl glass-panel border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold text-white tracking-tight">Executive Property Sales Dashboard</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Power BI Embedded Mode
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real estate sales performance connected to PostgreSQL `vw_neighborhood_sales_performance` & Power BI DAX engine.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
            <Filter className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-semibold text-slate-300">Neighborhood Slicer:</span>
            <select
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="bg-slate-950 text-white text-xs font-semibold py-1 px-2 rounded border border-slate-700 focus:outline-none focus:border-emerald-500"
            >
              <option value="All">All Neighborhoods</option>
              <option value="Waterfront Marina">Waterfront Marina</option>
              <option value="Tech Valley District">Tech Valley District</option>
              <option value="Downtown Heights">Downtown Heights</option>
              <option value="Suburban Hills">Suburban Hills</option>
              <option value="Historic Old Town">Historic Old Town</option>
            </select>
          </div>

          <button
            onClick={() => setShowDaxModal(true)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-teal-600/20 hover:bg-teal-600/30 border border-teal-500/40 text-teal-300 text-xs font-semibold transition"
          >
            <Code className="h-4 w-4" />
            <span>DAX Measures</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Sales Volume Card */}
        <div className="p-5 rounded-xl glass-card relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Sales Volume</span>
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{kpiMetrics.totalSalesVolume}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs font-semibold text-emerald-400 flex items-center">
                <TrendingUp className="h-3.5 w-3.5 mr-1" />
                {kpiMetrics.volumeGrowth}
              </span>
              <span className="text-xs text-slate-400">vs PY ($370M)</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
        </div>

        {/* Avg Price / SqFt */}
        <div className="p-5 rounded-xl glass-card relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Price / SqFt</span>
            <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
              <Home className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{kpiMetrics.avgPricePerSqFt}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs font-semibold text-emerald-400 flex items-center">
                <TrendingUp className="h-3.5 w-3.5 mr-1" />
                {kpiMetrics.priceSqFtGrowth}
              </span>
              <span className="text-xs text-slate-400">Appreciation Rate</span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
        </div>

        {/* Avg Days on Market */}
        <div className="p-5 rounded-xl glass-card relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Days on Market</span>
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 group-hover:scale-110 transition-transform">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{kpiMetrics.avgDaysOnMarket}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs font-semibold text-emerald-400 flex items-center">
                {kpiMetrics.domChange}
              </span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500"></div>
        </div>

        {/* Inventory Absorption */}
        <div className="p-5 rounded-xl glass-card relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Inventory Absorption</span>
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
              <Building2 className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{kpiMetrics.inventoryAbsorption}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs font-semibold text-purple-300">
                Seller's Market (&lt;4 mos)
              </span>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Volume Area Chart (2 Cols) */}
        <div className="lg:col-span-2 p-5 rounded-xl glass-panel space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white flex items-center space-x-2">
                <Building2 className="h-5 w-5 text-emerald-400" />
                <span>Monthly Property Sales Volume Trend</span>
              </h2>
              <p className="text-xs text-slate-400">Power BI Matrix Visual ({selectedNeighborhood})</p>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredTrends} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRealEstate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v / 1000000}M`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                  formatter={(val) => [`$${val.toLocaleString()}`, 'Sales Volume']}
                />
                <Area type="monotone" dataKey="volume" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRealEstate)" name="Sales Volume ($)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Neighborhood Volume Share */}
        <div className="p-5 rounded-xl glass-panel space-y-4">
          <div>
            <h2 className="text-base font-bold text-white">Neighborhood Volume Share</h2>
            <p className="text-xs text-slate-400">PostgreSQL Group By Neighborhood</p>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={neighborhoodPerformance}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="volume"
                >
                  {neighborhoodPerformance.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                  formatter={(val) => [`$${(val / 1000000).toFixed(1)}M`, 'Volume']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800">
            {neighborhoodPerformance.map((n) => (
              <div key={n.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: n.color }}></span>
                  <span className="text-slate-300 font-medium">{n.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-white">${(n.volume / 1000000).toFixed(0)}M</span>
                  <span className="text-emerald-400 text-[10px] font-mono">${n.avgPriceSqFt}/sqft</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Producing Real Estate Agents Table */}
      <div className="p-5 rounded-xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Top Real Estate Agents & Commission Audit</h2>
            <p className="text-xs text-slate-400">PostgreSQL Agent CTE Query Output</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-900">
                <th className="py-3 px-4">Agent Name & ID</th>
                <th className="py-3 px-4">Sales Volume ($)</th>
                <th className="py-3 px-4">Properties Sold</th>
                <th className="py-3 px-4">Commission Earned (2.5%)</th>
                <th className="py-3 px-4">Tier Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {topAgents.map((agent) => (
                <tr key={agent.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-white">{agent.name}</div>
                    <div className="text-slate-500 font-mono text-[10px]">{agent.id}</div>
                  </td>
                  <td className="py-3.5 px-4 text-emerald-400 font-mono font-semibold">{agent.salesVolume}</td>
                  <td className="py-3.5 px-4 text-slate-300">{agent.propertiesSold} homes</td>
                  <td className="py-3.5 px-4 text-slate-200 font-mono">{agent.commissionEarned}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                      agent.tier === 'Top Producer'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                    }`}>
                      {agent.tier}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* DAX Modal */}
      {showDaxModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Code className="h-5 w-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-white">Power BI Real Estate DAX Library</h3>
              </div>
              <button 
                onClick={() => setShowDaxModal(false)}
                className="text-slate-400 hover:text-white text-sm px-2 py-1 rounded bg-slate-800"
              >
                ✕ Close
              </button>
            </div>

            <div className="flex space-x-2 overflow-x-auto pb-2">
              {daxRealEstateMeasures.map((m, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedDax(m)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition ${
                    selectedDax.name === m.name 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>

            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto">
              <pre>{selectedDax.dax}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
