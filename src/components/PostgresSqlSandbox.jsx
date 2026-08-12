import React, { useState } from 'react';
import { 
  Database, Play, Clock, Table, FileCode, CheckCircle2, ChevronRight, Layers, Copy, Check 
} from 'lucide-react';
import { postgresRealEstateQueries } from '../data/mockData';

export default function PostgresSqlSandbox() {
  const [selectedQuery, setSelectedQuery] = useState(postgresRealEstateQueries[0]);
  const [queryCode, setQueryCode] = useState(postgresRealEstateQueries[0].sql);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionStats, setExecutionStats] = useState({ time: selectedQuery.executionTime, rows: selectedQuery.sampleResults.length });
  const [copied, setCopied] = useState(false);
  const [activeView, setActiveView] = useState('runner'); // 'runner' | 'schema'

  const handleSelectQuery = (q) => {
    setSelectedQuery(q);
    setQueryCode(q.sql);
    setExecutionStats({ time: q.executionTime, rows: q.sampleResults.length });
  };

  const handleRunSql = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setIsExecuting(false);
      const randomTime = (Math.random() * 1.2 + 1.1).toFixed(2);
      setExecutionStats({ time: `${randomTime} ms`, rows: selectedQuery.sampleResults.length });
    }, 600);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(queryCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl glass-panel border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Database className="h-6 w-6 text-emerald-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">PostgreSQL Real Estate Analytical Engine & Query Sandbox</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              PostgreSQL 15+
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Execute Window Functions (`AVG OVER`), Agent CTE Volume Rankings, and Inventory Absorption Rate aggregations.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveView('runner')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeView === 'runner' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            SQL Runner
          </button>
          <button
            onClick={() => setActiveView('schema')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeView === 'schema' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            Schema Browser
          </button>
        </div>
      </div>

      {activeView === 'runner' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Query Selector Sidebar */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">Real Estate SQL Query Library</h2>
            {postgresRealEstateQueries.map((q) => (
              <div
                key={q.id}
                onClick={() => handleSelectQuery(q)}
                className={`p-4 rounded-xl cursor-pointer border transition ${
                  selectedQuery.id === q.id 
                    ? 'bg-emerald-600/10 border-emerald-500/50 shadow-lg shadow-emerald-500/10' 
                    : 'glass-card border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">{q.category}</span>
                  <span className="text-[10px] text-slate-500 font-mono flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {q.executionTime}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white mt-1">{q.title}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{q.description}</p>
              </div>
            ))}
          </div>

          {/* SQL Editor & Results (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 rounded-xl glass-panel space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center space-x-2">
                  <FileCode className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-bold text-white">SQL Query Editor</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleCopyCode}
                    className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center space-x-1"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    onClick={handleRunSql}
                    disabled={isExecuting}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{isExecuting ? 'Running...' : 'Execute Query'}</span>
                  </button>
                </div>
              </div>

              <textarea
                value={queryCode}
                onChange={(e) => setQueryCode(e.target.value)}
                rows={10}
                className="w-full bg-slate-950 text-emerald-200 font-mono text-xs p-3 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500 leading-relaxed resize-none"
              />

              <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900/80 px-3 py-2 rounded-lg border border-slate-800">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center text-emerald-400 font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                    Status: Success
                  </span>
                  <span>Execution Time: <strong className="text-white font-mono">{executionStats.time}</strong></span>
                </div>
                <span>Rows Returned: <strong className="text-white font-mono">{executionStats.rows}</strong></span>
              </div>
            </div>

            {/* Results Table */}
            <div className="p-4 rounded-xl glass-panel space-y-3">
              <div className="flex items-center space-x-2">
                <Table className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-bold text-white">Query Output Result</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-900">
                      {Object.keys(selectedQuery.sampleResults[0] || {}).map((col) => (
                        <th key={col} className="py-2.5 px-3 uppercase text-[10px] tracking-wider text-emerald-400">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {selectedQuery.sampleResults.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40">
                        {Object.values(row).map((val, i) => (
                          <td key={i} className="py-2.5 px-3 text-slate-200">{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Schema Browser */
        <div className="p-6 rounded-xl glass-panel space-y-6">
          <h2 className="text-base font-bold text-white">PostgreSQL Real Estate Schema Architecture</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'neighborhoods', PK: 'neighborhood_id', count: '45 rows', cols: ['neighborhood_id (UUID)', 'neighborhood_name', 'city', 'zip_code', 'median_household_income'] },
              { title: 'properties', PK: 'property_id', FK: 'neighborhood_id -> neighborhoods', count: '12,450 rows', cols: ['property_id (UUID)', 'neighborhood_id', 'property_type', 'bedrooms', 'bathrooms', 'square_feet', 'list_price'] },
              { title: 'agents', PK: 'agent_id', count: '140 rows', cols: ['agent_id (UUID)', 'agent_name', 'email', 'agency_branch', 'commission_rate_pct'] },
              { title: 'sales_transactions', PK: 'transaction_id', FK: 'property_id -> properties', count: '6,450 rows', cols: ['transaction_id (UUID)', 'property_id', 'listing_agent_id', 'sale_price', 'closing_date', 'days_on_market'] },
              { title: 'ml_property_valuations', PK: 'valuation_id', FK: 'property_id -> properties', count: '12,450 rows', cols: ['valuation_id (SERIAL)', 'property_id', 'predicted_market_value', 'predicted_price_per_sqft'] }
            ].map((tbl, i) => (
              <div key={i} className="p-4 rounded-xl glass-card border border-slate-800 space-y-2">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center space-x-2">
                    <Table className="h-4 w-4 text-emerald-400" />
                    <span className="font-bold text-white text-sm">{tbl.title}</span>
                  </div>
                  <span className="text-[10px] text-slate-400">{tbl.count}</span>
                </div>
                <div className="space-y-1 text-xs font-mono">
                  {tbl.cols.map((c, j) => (
                    <div key={j} className="text-slate-300 flex items-center justify-between">
                      <span>{c}</span>
                      {j === 0 && <span className="text-[9px] px-1 bg-amber-500/20 text-amber-300 rounded">PK</span>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
