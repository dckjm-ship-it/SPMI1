import React, { useState } from 'react';
import { useData, Evaluation } from '../../context/DataContext';
import { ClipboardList, Star, ExternalLink } from 'lucide-react';

export default function Evaluasi() {
  const { standards, executions, evaluations, updateEvaluation } = useData();
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Evaluation>({
    standardId: '',
    score: 0,
    evaluatorNotes: '',
    evaluationDate: new Date().toISOString().split('T')[0]
  });

  const handleEvaluate = (stdId: string) => {
    setSelectedStandard(stdId);
    const existing = evaluations[stdId];
    if (existing) {
      setFormData(existing);
    } else {
      setFormData({
        standardId: stdId,
        score: 3,
        evaluatorNotes: '',
        evaluationDate: new Date().toISOString().split('T')[0]
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateEvaluation(formData);
    setSelectedStandard(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">3. Evaluasi (Monev)</h1>
        <p className="text-slate-500">Monitoring dan Evaluasi pencapaian standar.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-700">Standar</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Status Pelaksanaan</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Skor Evaluasi (0-4)</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Catatan Evaluator</th>
              <th className="px-6 py-4 font-semibold text-slate-700 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {standards.map((std) => {
              const execution = executions[std.id];
              const evaluation = evaluations[std.id];
              const isSelected = selectedStandard === std.id;

              return (
                <React.Fragment key={std.id}>
                  <tr className={`hover:bg-slate-50 transition-colors ${isSelected ? 'bg-blue-50' : ''}`}>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-800">{std.title}</div>
                      <div className="text-xs text-slate-500 font-mono">{std.code}</div>
                    </td>
                    <td className="px-6 py-4">
                      {execution ? (
                        <div className="flex flex-col">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium w-fit mb-1
                            ${execution.status === 'Selesai' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                            {execution.status}
                          </span>
                          <a href={execution.evidenceLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center text-xs">
                            <ExternalLink size={10} className="mr-1" /> Bukti
                          </a>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Belum ada laporan</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {evaluation ? (
                        <div className="flex items-center">
                          <span className="font-bold text-lg mr-1">{evaluation.score}</span>
                          <Star size={14} className="text-yellow-500 fill-current" />
                        </div>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 max-w-xs truncate text-slate-600">
                      {evaluation?.evaluatorNotes || '-'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleEvaluate(std.id)}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {evaluation ? 'Edit Nilai' : 'Evaluasi'}
                      </button>
                    </td>
                  </tr>
                  
                  {isSelected && (
                    <tr>
                      <td colSpan={5} className="bg-slate-50 p-6 border-b border-slate-200">
                        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                          <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <ClipboardList size={20} className="text-blue-600" />
                            Form Evaluasi Standar
                          </h4>
                          
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-slate-700 mb-1">Skor Evaluasi (0 - 4)</label>
                              <div className="flex items-center gap-4">
                                <input 
                                  type="range" 
                                  min="0" 
                                  max="4" 
                                  step="1"
                                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                                  value={formData.score}
                                  onChange={e => setFormData({...formData, score: parseInt(e.target.value)})}
                                />
                                <span className="text-2xl font-bold text-blue-600 w-8">{formData.score}</span>
                              </div>
                              <div className="flex justify-between text-xs text-slate-400 mt-1">
                                <span>0 (Gagal)</span>
                                <span>1 (Kurang)</span>
                                <span>2 (Cukup)</span>
                                <span>3 (Baik)</span>
                                <span>4 (Sangat Baik)</span>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-slate-700 mb-1">Catatan Evaluator</label>
                              <textarea 
                                required
                                className="w-full px-3 py-2 border rounded-md"
                                rows={3}
                                value={formData.evaluatorNotes}
                                onChange={e => setFormData({...formData, evaluatorNotes: e.target.value})}
                                placeholder="Berikan catatan perbaikan atau apresiasi..."
                              />
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                              <button 
                                type="button" 
                                onClick={() => setSelectedStandard(null)}
                                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                              >
                                Batal
                              </button>
                              <button 
                                type="submit" 
                                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg shadow-sm"
                              >
                                Simpan Evaluasi
                              </button>
                            </div>
                          </div>
                        </form>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
