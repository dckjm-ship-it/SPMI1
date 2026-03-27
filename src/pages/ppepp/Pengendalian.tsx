import React, { useState } from 'react';
import { useData, Control } from '../../context/DataContext';
import { AlertTriangle } from 'lucide-react';

export default function Pengendalian() {
  const { standards, executions, evaluations, controls, updateControl } = useData();
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Control>({
    standardId: '',
    findingType: 'Sesuai',
    findingDescription: '',
    auditDate: new Date().toISOString().split('T')[0]
  });

  const handleAudit = (stdId: string) => {
    setSelectedStandard(stdId);
    const existing = controls[stdId];
    if (existing) {
      setFormData(existing);
    } else {
      setFormData({
        standardId: stdId,
        findingType: 'Sesuai',
        findingDescription: '',
        auditDate: new Date().toISOString().split('T')[0]
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateControl(formData);
    setSelectedStandard(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">4. Pengendalian (AMI)</h1>
        <p className="text-slate-500">Audit Mutu Internal untuk memastikan kepatuhan standar.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {standards.map((std) => {
          const control = controls[std.id];
          const evaluation = evaluations[std.id];
          const isSelected = selectedStandard === std.id;
          
          let cardBorder = 'border-slate-200';
          if (control?.findingType === 'KTS Mayor') cardBorder = 'border-red-500';
          else if (control?.findingType === 'KTS Minor') cardBorder = 'border-orange-500';
          else if (control?.findingType === 'Sesuai') cardBorder = 'border-green-500';

          return (
            <div key={std.id} className={`bg-white rounded-xl shadow-sm border-l-4 ${cardBorder} p-6 flex flex-col justify-between transition-all hover:shadow-md`}>
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">{std.code}</span>
                  {control ? (
                    <span className={`text-xs font-bold px-2 py-1 rounded 
                      ${control.findingType.includes('KTS') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {control.findingType}
                    </span>
                  ) : (
                    <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded">Belum Diaudit</span>
                  )}
                </div>
                <h3 className="font-bold text-slate-800 mb-2 line-clamp-2">{std.title}</h3>
                
                <div className="text-sm text-slate-500 space-y-1 mb-4">
                  <p>Skor Evaluasi: <span className="font-semibold text-slate-700">{evaluation ? evaluation.score : '-'}</span></p>
                  <p>Status Pelaksanaan: <span className="font-semibold text-slate-700">{executions[std.id]?.status || 'Belum'}</span></p>
                </div>

                {control && (
                  <div className="bg-slate-50 p-3 rounded-lg text-sm mb-4">
                    <p className="font-semibold text-slate-700 text-xs uppercase mb-1">Temuan Audit:</p>
                    <p className="text-slate-600 italic">"{control.findingDescription}"</p>
                  </div>
                )}
              </div>

              <button 
                onClick={() => handleAudit(std.id)}
                className="w-full mt-2 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors"
              >
                {control ? 'Update Temuan' : 'Input Temuan Audit'}
              </button>

              {isSelected && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                      <h3 className="font-bold text-slate-800">Audit Mutu Internal</h3>
                      <button onClick={() => setSelectedStandard(null)} className="text-slate-400 hover:text-slate-600">&times;</button>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="p-6 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Temuan</label>
                        <select 
                          className="w-full px-3 py-2 border rounded-md"
                          value={formData.findingType}
                          onChange={e => setFormData({...formData, findingType: e.target.value as any})}
                        >
                          <option value="Sesuai">Sesuai (Memenuhi Standar)</option>
                          <option value="Observasi">Observasi (Potensi Masalah)</option>
                          <option value="KTS Minor">KTS Minor (Ketidaksesuaian Ringan)</option>
                          <option value="KTS Mayor">KTS Mayor (Ketidaksesuaian Berat)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi Temuan</label>
                        <textarea 
                          required
                          className="w-full px-3 py-2 border rounded-md"
                          rows={4}
                          value={formData.findingDescription}
                          onChange={e => setFormData({...formData, findingDescription: e.target.value})}
                          placeholder="Jelaskan detail ketidaksesuaian atau observasi yang ditemukan..."
                        />
                      </div>

                      <div className="flex justify-end pt-2 space-x-3">
                        <button 
                          type="button" 
                          onClick={() => setSelectedStandard(null)}
                          className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                        >
                          Batal
                        </button>
                        <button 
                          type="submit" 
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          Simpan Temuan
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
