import React, { useState } from 'react';
import { useData, Improvement } from '../../context/DataContext';
import { TrendingUp, CheckCircle, Clock, Calendar } from 'lucide-react';

export default function Peningkatan() {
  const { standards, executions, controls, improvements, updateImprovement } = useData();
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Improvement>({
    standardId: '',
    actionPlan: '',
    responsiblePerson: '',
    targetDate: ''
  });

  const handleImprove = (stdId: string) => {
    setSelectedStandard(stdId);
    const existing = improvements[stdId];
    if (existing) {
      setFormData(existing);
    } else {
      setFormData({
        standardId: stdId,
        actionPlan: '',
        responsiblePerson: '',
        targetDate: new Date().toISOString().split('T')[0]
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateImprovement(formData);
    setSelectedStandard(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">5. Peningkatan (RTM)</h1>
        <p className="text-slate-500">Rapat Tinjauan Manajemen & Rencana Tindak Lanjut.</p>
      </div>

      <div className="space-y-4">
        {standards.map((std) => {
          const control = controls[std.id];
          const improvement = improvements[std.id];
          const isSelected = selectedStandard === std.id;

          // Only show standards that have been audited (controlled)
          if (!control) return null;

          return (
            <div key={std.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all hover:shadow-md">
              <div className="flex flex-col md:flex-row gap-6">
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{std.code}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${control.findingType.includes('KTS') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {control.findingType}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-1">{std.title}</h3>
                  <p className="text-sm text-slate-500 mb-3">Temuan Audit: "{control.findingDescription}"</p>
                  
                  {improvement ? (
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mt-4">
                      <h4 className="font-semibold text-blue-800 text-sm mb-2 flex items-center">
                        <TrendingUp size={16} className="mr-2" /> Rencana Peningkatan
                      </h4>
                      <p className="text-slate-700 text-sm mb-2">{improvement.actionPlan}</p>
                      <div className="flex items-center text-xs text-slate-500 space-x-4">
                        <span className="flex items-center"><Calendar size={14} className="mr-1"/> Target: {improvement.targetDate}</span>
                        <span className="flex items-center"><CheckCircle size={14} className="mr-1"/> PIC: {improvement.responsiblePerson}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-orange-50 border border-orange-100 rounded-lg p-4 mt-4 flex items-center text-orange-700 text-sm">
                      <Clock size={18} className="mr-2" />
                      <span>Belum ada rencana tindak lanjut (RTL).</span>
                    </div>
                  )}
                </div>

                <div className="md:w-1/3 flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                  <button 
                    onClick={() => handleImprove(std.id)}
                    className="w-full py-2 px-4 bg-white border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium shadow-sm"
                  >
                    {improvement ? 'Edit Rencana' : 'Buat Rencana Tindak Lanjut'}
                  </button>
                </div>

              </div>

              {isSelected && (
                <div className="mt-6 border-t border-slate-100 pt-6 animate-in fade-in slide-in-from-top-2">
                  <h4 className="font-bold text-slate-800 mb-4">Form Rencana Peningkatan Mutu</h4>
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Rencana Aksi (Action Plan)</label>
                      <textarea 
                        required
                        className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                        rows={3}
                        value={formData.actionPlan}
                        onChange={e => setFormData({...formData, actionPlan: e.target.value})}
                        placeholder="Jelaskan langkah konkret perbaikan..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Penanggung Jawab (PIC)</label>
                      <input 
                        required
                        className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.responsiblePerson}
                        onChange={e => setFormData({...formData, responsiblePerson: e.target.value})}
                        placeholder="Nama Dosen/Unit"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Target Penyelesaian</label>
                      <input 
                        type="date"
                        required
                        className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.targetDate}
                        onChange={e => setFormData({...formData, targetDate: e.target.value})}
                      />
                    </div>
                    <div className="md:col-span-2 flex justify-end space-x-3 pt-2">
                      <button 
                        type="button" 
                        onClick={() => setSelectedStandard(null)}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                      >
                        Batal
                      </button>
                      <button 
                        type="submit" 
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm"
                      >
                        Simpan Rencana
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          );
        })}

        {standards.filter(std => controls[std.id]).length === 0 && (
          <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
            <p className="text-slate-500">Belum ada standar yang diaudit (Pengendalian).</p>
            <p className="text-sm text-slate-400">Silakan lakukan Audit Mutu Internal terlebih dahulu.</p>
          </div>
        )}
      </div>
    </div>
  );
}
