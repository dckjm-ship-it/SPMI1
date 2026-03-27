import React, { useState } from 'react';
import { useData, Standard } from '../../context/DataContext';
import { Plus, FileText } from 'lucide-react';

export default function Penetapan() {
  const { standards, addStandard } = useData();
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState<Omit<Standard, 'id'>>({
    title: '',
    code: '',
    category: 'Pendidikan',
    target: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addStandard(formData);
    setShowForm(false);
    setFormData({ title: '', code: '', category: 'Pendidikan', target: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">1. Penetapan Standar</h1>
          <p className="text-slate-500">Menetapkan standar mutu yang akan dicapai.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus size={18} />
          <span>Tambah Standar</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="font-bold text-lg mb-4">Form Penetapan Standar Baru</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Judul Standar</label>
              <input 
                required
                className="w-full px-3 py-2 border rounded-md"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                placeholder="Contoh: Standar Kompetensi Lulusan"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Kode Dokumen</label>
              <input 
                required
                className="w-full px-3 py-2 border rounded-md"
                value={formData.code}
                onChange={e => setFormData({...formData, code: e.target.value})}
                placeholder="Contoh: STD-PEND-01"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
              <select 
                className="w-full px-3 py-2 border rounded-md"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value as any})}
              >
                <option value="Pendidikan">Pendidikan</option>
                <option value="Penelitian">Penelitian</option>
                <option value="Pengabdian">Pengabdian</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Target Capaian</label>
              <textarea 
                required
                className="w-full px-3 py-2 border rounded-md"
                rows={2}
                value={formData.target}
                onChange={e => setFormData({...formData, target: e.target.value})}
                placeholder="Deskripsi target yang harus dicapai..."
              />
            </div>
            <div className="md:col-span-2 flex justify-end space-x-2">
              <button 
                type="button" 
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-md"
              >
                Batal
              </button>
              <button 
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Simpan Standar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-700">Kode</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Judul Standar</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Kategori</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Target</th>
              <th className="px-6 py-4 font-semibold text-slate-700 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {standards.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                  Belum ada standar yang ditetapkan.
                </td>
              </tr>
            ) : (
              standards.map((std) => (
                <tr key={std.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-500">{std.code}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{std.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium 
                      ${std.category === 'Pendidikan' ? 'bg-blue-100 text-blue-700' : 
                        std.category === 'Penelitian' ? 'bg-green-100 text-green-700' :
                        std.category === 'Pengabdian' ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-700'}`}>
                      {std.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 max-w-xs truncate" title={std.target}>{std.target}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 hover:text-blue-800 font-medium">Detail</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
