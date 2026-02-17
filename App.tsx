
import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Trash2, Calculator, Layout, ClipboardList } from 'lucide-react';
import { BeamMember, SummaryStats } from './types';
import BeamForm from './components/BeamForm';
import BeamList from './components/BeamList';
import Summary from './components/Summary';

const STORAGE_KEY = 'h_beam_calculator_data_v2';

const App: React.FC = () => {
  const [members, setMembers] = useState<BeamMember[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMembers(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved data", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  }, [members]);

  const addMember = (member: Omit<BeamMember, 'id' | 'createdAt'>) => {
    const newMember: BeamMember = {
      ...member,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setMembers(prev => [newMember, ...prev]);
  };

  const deleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  const clearAll = () => {
    if (window.confirm('全てのデータを削除しますか？')) {
      setMembers([]);
    }
  };

  const stats = useMemo<SummaryStats>(() => {
    return members.reduce((acc, m) => ({
      totalCount: acc.totalCount + 1,
      totalQuantity: acc.totalQuantity + m.quantity,
      totalArea: acc.totalArea + m.totalArea,
      totalCost: acc.totalCost + (m.totalCost || 0),
    }), { totalCount: 0, totalQuantity: 0, totalArea: 0, totalCost: 0 });
  }, [members]);

  return (
    <div className="min-h-screen pb-12 bg-slate-200">
      <header className="bg-slate-950 text-white shadow-2xl sticky top-0 z-50 border-b-2 border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg">
              <Calculator className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter">Ｈ鋼m2計算</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">H-Beam Construction Area & Cost</p>
            </div>
          </div>
          
          <button
            onClick={clearAll}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl transition-all font-black shadow-lg text-sm active:scale-95"
          >
            <Trash2 className="w-4 h-4" />
            リストを空にする
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 mt-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-4 space-y-6">
            <section className="bg-white rounded-3xl shadow-xl border-2 border-slate-300 overflow-hidden">
              <div className="bg-slate-100 border-b-2 border-slate-200 px-8 py-5 flex items-center gap-3">
                <Plus className="w-6 h-6 text-blue-700" strokeWidth={3} />
                <h2 className="font-black text-slate-950 text-lg">新規部材を登録</h2>
              </div>
              <div className="p-8">
                <BeamForm onAdd={addMember} />
              </div>
            </section>

            <section className="bg-slate-900 rounded-3xl shadow-xl p-8 space-y-5 text-white">
              <h3 className="font-black text-xl flex items-center gap-3 border-b border-slate-700 pb-3 text-blue-400">
                <Layout className="w-5 h-5" />
                計算基準
              </h3>
              <div className="text-sm space-y-4">
                <p className="font-bold text-slate-300 leading-relaxed">
                  底部(1面)と両側面(2面)のみを計算対象とします（天端および内側フランジは除外）。
                </p>
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                  <p className="text-blue-400 font-black mb-2 text-xs">面積計算式:</p>
                  <code className="block text-xs font-mono text-slate-200 leading-6">
                    展開(m) = (H×2 + B×1) / 1000<br/>
                    合計m2 = 展開 × (L / 1000) × 本数
                  </code>
                </div>
                <p className="text-xs text-slate-500 font-bold">
                  ※入力値(H, B, L)は mm 単位、面積は m² で算出されます。
                </p>
              </div>
            </section>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <Summary stats={stats} />
            
            <section className="bg-white rounded-3xl shadow-xl border-2 border-slate-300 overflow-hidden min-h-[500px]">
              <div className="bg-slate-100 border-b-2 border-slate-200 px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ClipboardList className="w-6 h-6 text-blue-700" strokeWidth={3} />
                  <h2 className="font-black text-slate-950 text-lg">保存済み部材リスト</h2>
                </div>
                <div className="flex items-center gap-2 font-black text-slate-500 text-sm bg-white px-4 py-1.5 rounded-full border border-slate-300">
                  <span>登録数:</span>
                  <span className="text-slate-950">{members.length}</span>
                </div>
              </div>
              <BeamList members={members} onDelete={deleteMember} />
            </section>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-6 mt-16 pb-10 text-center text-slate-500 font-black tracking-widest text-xs uppercase">
        <p>©Osawa Ren</p>
      </footer>
    </div>
  );
};

export default App;
