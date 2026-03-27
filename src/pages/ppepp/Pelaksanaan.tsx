import React, { useState } from 'react';
import { useData, Execution } from '../../context/DataContext';
import { Link, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function Pelaksanaan() {
  const { standards, executions, updateExecution } = useData();
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Execution>({
    standardId: '',
    status: 'Sedang Dilaksanakan',
    evidenceLink: '',
    implementationDate: new Date().toISOString().split('T')[0]
  });

  const handleEdit = (stdId: string) => {
    setSelectedStandard(stdId);
    const existing = executions[stdId];
    if (existing) {
      setFormData(existing);
    } else {
      setFormData({
        standardId: stdId,
        status: 'Sedang Dilaksanakan',
        evidenceLink: '',
        implementationDate: new Date().toISOString().split('T')[0]
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateExecution(formData);
    setSelectedStandard(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">2. Pelaksanaan Standar</h1>
        <p className="text-slate-500">Pelaporan bukti pelaksanaan atas standar yang ditetapkan.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {standards.map((std) => {
          const execution = executions[std.id];
          const isSelected = selectedStandard === std.id;

          return (
            <div key={std.id} className={`bg-white rounded-xl shadow-sm border transition-all ${isSelected ? 'border-blue-500 ring-1 ring-blue-500' : 'border-slate-200'}`}>
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2 text-sm text-slate-500 mb-1">
                    <span className="font-mono bg-slate-100 px-2 py-0.5 rounded">{std.code}</span>
                    <span>•</span>
                    <span>{std.category}</span>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800">{std.title}</h3>
                  <p className="text-slate-600 mt-1">{std.target}</p>
                </div>

                <div className="flex items-center space-x-4">
                  {execution ? (
                     <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2
                      ${execution.status === 'Selesai' ? 'bg-green-100 text-green-700' : 
                        execution.status === 'Sedang Dilaksanakan' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}`}>
                        {execution.status === 'Selesai' ? <CheckCircle size={16} /> : <Clock size={16} />}
                        <span>{execution.status}</span>
                     </div>
                  ) : (
                    <div className="px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-500 flex items-center space-x-2">
                      <AlertCircle size={16} />
                      <span>Belum Dilaporkan</span>
                    </div>
                  )}
                  
                  <button 
                    onClick={() => handleEdit(std.id)}
                    className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                  >
                    {execution ? 'Update Laporan' : 'Lapor Pelaksanaan'}
                  </button>
                </div>
              </div>

              {isSelected && (
                <div className="border-t border-slate-100 p-6 bg-slate-50 rounded-b-xl animate-in fade-in slide-in-from-top-2">
                  <h4 className="font-semibold text-slate-700 mb-4">Update Status Pelaksanaan</h4>
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                      <select 
                        className="w-full px-3 py-2 border rounded-md"
                        value={formData.status}
                        onChange={e => setFormData({...formData, status: e.target.value as any})}
                      >
                        <option value="Belum Dilaksanakan">Belum Dilaksanakan</option>
                        <option value="Sedang Dilaksanakan">Sedang Dilaksanakan</option>
                        <option value="Selesai">Selesai</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Pelaksanaan</label>
                      <input 
                        type="date"
                        required
                        className="w-full px-3 py-2 border rounded-md"
                        value={formData.implementationDate}
                        onChange={e => setFormData({...formData, implementationDate: e.target.value})}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Link Bukti (Google Drive/Dokumen)</label>
                      <div className="relative">
                        <Link className="absolute left-3 top-2.5 text-slate-400" size={16} />
                        <input 
                          type="url"
                          required
                          className="w-full pl-10 pr-3 py-2 border rounded-md"
                          placeholder="https://..."
                          value={formData.evidenceLink}
                          onChange={e => setFormData({...formData, evidenceLink: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2 flex justify-end space-x-3 mt-2">
                      <button 
                        type="button"
                        onClick={() => setSelectedStandard(null)}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg"
                      >
                        Batal
                      </button>
                      <button 
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md"
                      >
                        Simpan Laporan
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
