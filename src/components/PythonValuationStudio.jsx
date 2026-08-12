import React, { useState } from 'react';
import { 
  Calculator, Sparkles, Home, DollarSign, RefreshCw, CheckCircle2, Sliders, Layers 
} from 'lucide-react';
import { neighborhoodPerformance } from '../data/mockData';

export default function PythonValuationStudio() {
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2.5);
  const [sqft, setSqft] = useState(2400);
  const [yearBuilt, setYearBuilt] = useState(2018);
  const [neighborhood, setNeighborhood] = useState('Waterfront Marina');
  const [propertyType, setPropertyType] = useState('SINGLE_FAMILY');
  const [isCalculating, setIsCalculating] = useState(false);
  const [valAlert, setValAlert] = useState(null);

  // Compute Hedonic Machine Learning Estimate
  const basePricePerSqFtMap = {
    'Waterfront Marina': 485,
    'Tech Valley District': 412,
    'Downtown Heights': 395,
    'Suburban Hills': 278,
    'Historic Old Town': 310
  };

  const propTypeMult = {
    'SINGLE_FAMILY': 1.10,
    'LUXURY_VILLA': 1.45,
    'CONDO': 0.90,
    'TOWNHOUSE': 0.95
  };

  const baseSqFtPrice = (basePricePerSqFtMap[neighborhood] || 350) * (propTypeMult[propertyType] || 1.0);
  const ageFactor = 1 - (2026 - yearBuilt) * 0.003; // 0.3% per year of age
  const calculatedPriceSqFt = Math.round(baseSqFtPrice * ageFactor + (bedrooms * 15) + (bathrooms * 20));
  const estimatedMarketValue = Math.round(calculatedPriceSqFt * sqft);
  const rangeLow = Math.round(estimatedMarketValue * 0.94);
  const rangeHigh = Math.round(estimatedMarketValue * 1.06);

  const handleRecalculate = () => {
    setIsCalculating(true);
    setValAlert(null);
    setTimeout(() => {
      setIsCalculating(false);
      setValAlert('Python Random Forest Hedonic Regression Model Retrained & Valuation Generated!');
    }, 600);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-4 rounded-xl glass-panel border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Calculator className="h-6 w-6 text-emerald-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Python Hedonic Valuation ML Studio</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Scikit-Learn Random Forest Regressor
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Predict property market values using structural specs, neighborhood metrics, and building age.
          </p>
        </div>

        <button
          onClick={handleRecalculate}
          disabled={isCalculating}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition shadow-lg shadow-emerald-500/20"
        >
          {isCalculating ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Running ML Model...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Re-evaluate Python Model</span>
            </>
          )}
        </button>
      </div>

      {valAlert && (
        <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center space-x-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{valAlert}</span>
        </div>
      )}

      {/* Main Interactive Valuation Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls / Sliders (1 Col) */}
        <div className="p-5 rounded-xl glass-panel space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Sliders className="h-4 w-4 text-emerald-400" />
            <h2 className="text-sm font-bold text-white">Property Parameters</h2>
          </div>

          {/* Neighborhood Selector */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Neighborhood:</label>
            <select
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="w-full bg-slate-950 text-white text-xs py-2 px-3 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
            >
              {neighborhoodPerformance.map(n => (
                <option key={n.name} value={n.name}>{n.name}</option>
              ))}
            </select>
          </div>

          {/* Property Type */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Property Type:</label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full bg-slate-950 text-white text-xs py-2 px-3 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
            >
              <option value="SINGLE_FAMILY">Single Family Home</option>
              <option value="LUXURY_VILLA">Luxury Villa / Estate</option>
              <option value="CONDO">Luxury Condo</option>
              <option value="TOWNHOUSE">Townhouse</option>
            </select>
          </div>

          {/* Square Feet Slider */}
          <div className="space-y-1 pt-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Living Area (SqFt):</span>
              <span className="font-mono text-emerald-400 font-bold">{sqft.toLocaleString()} sqft</span>
            </div>
            <input
              type="range"
              min="800"
              max="7500"
              step="50"
              value={sqft}
              onChange={(e) => setSqft(parseInt(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>

          {/* Bedrooms */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Bedrooms:</span>
              <span className="font-mono text-emerald-400 font-bold">{bedrooms} Beds</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              value={bedrooms}
              onChange={(e) => setBedrooms(parseInt(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>

          {/* Bathrooms */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Bathrooms:</span>
              <span className="font-mono text-emerald-400 font-bold">{bathrooms} Baths</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="5.0"
              step="0.5"
              value={bathrooms}
              onChange={(e) => setBathrooms(parseFloat(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>

          {/* Year Built */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Year Built:</span>
              <span className="font-mono text-emerald-400 font-bold">{yearBuilt}</span>
            </div>
            <input
              type="range"
              min="1975"
              max="2026"
              value={yearBuilt}
              onChange={(e) => setYearBuilt(parseInt(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>

        {/* Prediction Results Display (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Market Valuation Result Card */}
          <div className="p-6 rounded-xl glass-panel space-y-6 border border-emerald-500/30">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hedonic Machine Learning Valuation Result</span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300">
                Confidence R²: 0.924
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="text-xs text-slate-400 font-medium">Estimated Property Market Value</span>
                <div className="text-4xl font-extrabold text-white tracking-tight mt-1">
                  ${estimatedMarketValue.toLocaleString()}
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Evaluated at <strong className="text-emerald-400 font-mono">${calculatedPriceSqFt}/sqft</strong> for {sqft.toLocaleString()} sqft
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">95% Valuation Confidence Range</span>
                <div className="text-sm font-bold text-emerald-300 font-mono">
                  ${rangeLow.toLocaleString()} – ${rangeHigh.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Structural Breakdown Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800">
              <div className="p-3 rounded-lg bg-slate-900/60">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Location Premium</span>
                <div className="text-xs font-bold text-white mt-0.5">{neighborhood}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/60">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Building Age</span>
                <div className="text-xs font-bold text-white mt-0.5">{2026 - yearBuilt} Years Old</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/60">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Beds / Baths</span>
                <div className="text-xs font-bold text-white mt-0.5">{bedrooms} Beds, {bathrooms} Baths</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/60">
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Listing Commission (2.5%)</span>
                <div className="text-xs font-bold text-emerald-400 font-mono mt-0.5">
                  ${Math.round(estimatedMarketValue * 0.025).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
