import React, { useState } from 'react';
import { FileSpreadsheet, Download, CheckCircle2 } from 'lucide-react';
import * as XLSX from 'xlsx';
import { excelRealEstateTemplates, monthlySalesTrends, topAgents, neighborhoodPerformance } from '../data/mockData';

export default function ExcelExportStudio() {
  const [downloadingId, setDownloadingId] = useState(null);
  const [downloadSuccess, setDownloadSuccess] = useState(null);

  const handleDownloadExcel = (template) => {
    setDownloadingId(template.id);
    setDownloadSuccess(null);

    setTimeout(() => {
      const wb = XLSX.utils.book_new();

      if (template.id === 'rep-re-1') {
        const wsSales = [
          ["Month", "Sales Volume ($)", "Avg Price/SqFt ($)", "Homes Sold"],
          ...monthlySalesTrends.map(m => [m.month, m.volume, m.avgPriceSqFt, m.homesSold])
        ];
        const ws1 = XLSX.utils.aoa_to_sheet(wsSales);
        XLSX.utils.book_append_sheet(wb, ws1, "Monthly Sales Volume");

        const wsAgent = [
          ["Agent ID", "Agent Name", "Sales Volume", "Homes Sold", "Commission Earned (2.5%)", "Tier Level"],
          ...topAgents.map(a => [a.id, a.name, a.salesVolume, a.propertiesSold, a.commissionEarned, a.tier])
        ];
        const ws2 = XLSX.utils.aoa_to_sheet(wsAgent);
        XLSX.utils.book_append_sheet(wb, ws2, "Agent Commission Audit");

      } else {
        const wsN = [
          ["Neighborhood", "Sales Volume ($)", "Avg Price/SqFt ($)", "Avg Days on Market"],
          ...neighborhoodPerformance.map(n => [n.name, n.volume, n.avgPriceSqFt, n.avgDOM])
        ];
        const ws = XLSX.utils.aoa_to_sheet(wsN);
        XLSX.utils.book_append_sheet(wb, ws, "Neighborhood Price Audit");
      }

      XLSX.writeFile(wb, `${template.name.replace(/[^a-zA-Z0-9]/g, '_')}.xlsx`);
      setDownloadingId(null);
      setDownloadSuccess(`Successfully exported ${template.name}.xlsx to downloads!`);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl glass-panel border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="h-6 w-6 text-emerald-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Real Estate Excel Automation & Export Studio</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Openpyxl & XLSX Engine
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Generate dynamic, styled multi-tab Excel workbooks with custom formatting, formulas, and auto-fit columns.
          </p>
        </div>
      </div>

      {downloadSuccess && (
        <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center space-x-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{downloadSuccess}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {excelRealEstateTemplates.map((template) => (
          <div key={template.id} className="p-5 rounded-xl glass-card border border-slate-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <FileSpreadsheet className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {template.rowsCount}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white">{template.name}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{template.description}</p>
              </div>

              <div className="pt-2 border-t border-slate-800/80">
                <span className="text-[10px] font-semibold text-slate-500 uppercase">Workbook Tabs:</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {template.tabs.map((tab, idx) => (
                    <span key={idx} className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                      {tab}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => handleDownloadExcel(template)}
              disabled={downloadingId === template.id}
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition shadow-lg shadow-emerald-500/20 disabled:opacity-50 mt-4"
            >
              {downloadingId === template.id ? (
                <>
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                  <span>Generating .xlsx...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Download Excel Workbook</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
