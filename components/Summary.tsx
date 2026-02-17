
import React from 'react';
import { SummaryStats } from '../types';
import { Layers, Box, Maximize, CircleDollarSign } from 'lucide-react';

interface SummaryProps {
  stats: SummaryStats;
}

const Summary: React.FC<SummaryProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-200 flex items-center gap-4">
        <div className="p-3 bg-slate-100 text-slate-700 rounded-xl">
          <Layers className="w-6 h-6" />
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">部材種別</p>
          <p className="text-2xl font-black text-slate-950">{stats.totalCount}</p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border-2 border-slate-200 flex items-center gap-4">
        <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
          <Box className="w-6 h-6" />
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">合計本数</p>
          <p className="text-2xl font-black text-slate-950">{stats.totalQuantity} <span className="text-sm font-bold text-slate-400">本</span></p>
        </div>
      </div>

      <div className="bg-blue-700 p-5 rounded-2xl shadow-xl border-b-4 border-blue-900 flex items-center gap-4 text-white">
        <div className="p-3 bg-white/20 rounded-xl">
          <Maximize className="w-6 h-6" />
        </div>
        <div>
          <p className="text-[10px] font-black text-blue-100 uppercase tracking-widest">合計施工面積</p>
          <p className="text-2xl font-black">{stats.totalArea.toFixed(3)} <span className="text-sm font-bold text-blue-200">m²</span></p>
        </div>
      </div>

      <div className="bg-emerald-700 p-5 rounded-2xl shadow-xl border-b-4 border-emerald-900 flex items-center gap-4 text-white">
        <div className="p-3 bg-white/20 rounded-xl">
          <CircleDollarSign className="w-6 h-6" />
        </div>
        <div>
          <p className="text-[10px] font-black text-emerald-100 uppercase tracking-widest">概算合計費用</p>
          <p className="text-2xl font-black">¥{stats.totalCost.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Summary;
