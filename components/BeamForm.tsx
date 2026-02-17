
import React, { useState } from 'react';
import { Save, JapaneseYen } from 'lucide-react';
import { BeamMember } from '../types';

interface BeamFormProps {
  onAdd: (member: Omit<BeamMember, 'id' | 'createdAt'>) => void;
}

const BeamForm: React.FC<BeamFormProps> = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    height: '',
    width: '',
    length: '',
    quantity: '1',
    unitPrice: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const h = parseFloat(formData.height);
    const b = parseFloat(formData.width);
    const l_mm = parseFloat(formData.length);
    const qty = parseInt(formData.quantity);
    const price = parseFloat(formData.unitPrice) || 0;

    if (isNaN(h) || isNaN(b) || isNaN(l_mm) || isNaN(qty)) return;

    // Formula: (2H + B) in meters * Length in meters
    // Logic: Bottom (1 side) + Sides (2 sides). No inner flanges.
    const l_m = l_mm / 1000;
    const perimeterM = (2 * h + b) / 1000;
    const areaPerPiece = perimeterM * l_m;
    const totalArea = areaPerPiece * qty;
    const totalCost = totalArea * price;

    onAdd({
      name: formData.name || `${h}×${b}`,
      height: h,
      width: b,
      length: l_mm,
      quantity: qty,
      unitPrice: price,
      areaPerPiece: Number(areaPerPiece.toFixed(4)),
      totalArea: Number(totalArea.toFixed(4)),
      totalCost: Math.round(totalCost),
    });

    // Reset keeping sizes if adding variations
    setFormData(prev => ({
      ...prev,
      name: '',
      length: '',
    }));
  };

  const inputClass = "w-full px-4 py-3 border-2 border-slate-500 rounded-lg focus:ring-4 focus:ring-blue-600/20 focus:border-blue-700 transition-all outline-none text-slate-950 font-black placeholder-slate-400 bg-white text-lg";
  const labelClass = "block text-base font-black text-slate-900 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={labelClass}>部材名称</label>
        <input
          type="text"
          placeholder="例: 大梁 G1"
          className={inputClass}
          value={formData.name}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>高さ H (mm)</label>
          <input
            type="number"
            required
            min="0"
            step="1"
            placeholder="300"
            className={inputClass}
            value={formData.height}
            onChange={e => setFormData({ ...formData, height: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass}>幅 B (mm)</label>
          <input
            type="number"
            required
            min="0"
            step="1"
            placeholder="150"
            className={inputClass}
            value={formData.width}
            onChange={e => setFormData({ ...formData, width: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>全長 L (mm)</label>
          <input
            type="number"
            required
            min="0"
            step="1"
            placeholder="4500"
            className={inputClass}
            value={formData.length}
            onChange={e => setFormData({ ...formData, length: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass}>本数 (N)</label>
          <input
            type="number"
            required
            min="1"
            className={inputClass}
            value={formData.quantity}
            onChange={e => setFormData({ ...formData, quantity: e.target.value })}
          />
        </div>
      </div>

      <div className="relative">
        <label className={labelClass}>施工単価 (円/m²)</label>
        <div className="relative">
          <input
            type="number"
            min="0"
            placeholder="2500"
            className={`${inputClass} pl-12`}
            value={formData.unitPrice}
            onChange={e => setFormData({ ...formData, unitPrice: e.target.value })}
          />
          <JapaneseYen className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-600" />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-slate-900 hover:bg-black text-white font-black py-4 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xl transition-all active:scale-[0.98] mt-4 text-xl border-b-4 border-slate-700 active:border-b-0"
      >
        <Save className="w-6 h-6" />
        リストに保存
      </button>
    </form>
  );
};

export default BeamForm;
