
import React from 'react';
import { Trash2, AlertCircle, Info } from 'lucide-react';
import { BeamMember } from '../types';

interface BeamListProps {
  members: BeamMember[];
  onDelete: (id: string) => void;
}

const BeamList: React.FC<BeamListProps> = ({ members, onDelete }) => {
  if (members.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-500 bg-slate-50/50 rounded-xl m-4 border-2 border-dashed border-slate-300">
        <AlertCircle className="w-16 h-16 mb-4 text-slate-300" />
        <p className="font-black text-xl text-slate-400">登録された部材はありません</p>
        <p className="text-sm font-bold mt-2">左のフォームから部材を追加してください</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-900 text-white text-xs uppercase tracking-widest font-black">
          <tr>
            <th className="px-6 py-4">部材 / サイズ(mm)</th>
            <th className="px-6 py-4">全長 × 数量</th>
            <th className="px-6 py-4">単価(円)</th>
            <th className="px-6 py-4">施工面積 (m²)</th>
            <th className="px-6 py-4">小計 (税込)</th>
            <th className="px-6 py-4 text-right">操作</th>
          </tr>
        </thead>
        <tbody className="divide-y-2 divide-slate-200">
          {members.map((member) => (
            <tr key={member.id} className="hover:bg-blue-50/50 transition-colors group">
              <td className="px-6 py-5">
                <div className="font-black text-slate-950 text-base leading-tight">{member.name}</div>
                <div className="text-sm text-slate-700 font-bold mt-1">
                  H:{member.height} × B:{member.width}
                </div>
              </td>
              <td className="px-6 py-5">
                <div className="text-sm text-slate-900 font-black">
                  {(member.length).toLocaleString()} <span className="text-[10px] font-bold text-slate-500">mm</span>
                </div>
                <div className="text-xs text-slate-600 font-bold">
                   × {member.quantity} 本
                </div>
              </td>
              <td className="px-6 py-5 text-sm text-slate-800 font-bold">
                {member.unitPrice > 0 ? `¥${member.unitPrice.toLocaleString()}` : '-'}
              </td>
              <td className="px-6 py-5">
                <div className="text-base font-black text-blue-900">
                  {member.totalArea.toFixed(3)} <span className="text-[10px] font-bold">m²</span>
                </div>
                <div className="text-[10px] text-slate-600 font-bold">
                  (単価: {member.areaPerPiece.toFixed(3)})
                </div>
              </td>
              <td className="px-6 py-5">
                <div className="text-base font-black text-emerald-700">
                  ¥{member.totalCost.toLocaleString()}
                </div>
              </td>
              <td className="px-6 py-5 text-right">
                <button
                  onClick={() => onDelete(member.id)}
                  className="p-3 text-slate-400 hover:text-red-600 hover:bg-red-100 rounded-xl transition-all border-2 border-transparent hover:border-red-200 shadow-sm"
                  title="削除"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="p-4 bg-blue-50/50 flex items-center gap-2 text-blue-800 text-[11px] font-bold border-t border-blue-100">
        <Info className="w-4 h-4" />
        <span>計算式: 施工面積 m² = ((H×2 + B×1) / 1000) × (L(mm) / 1000) × 本数</span>
      </div>
    </div>
  );
};

export default BeamList;
