import React, { useState, useEffect } from 'react';
import { useAuth, User, UserRole } from '../context/AuthContext';
import { Trash2, Users, Shield, Plus, Edit2, X, Save } from 'lucide-react';

export default function ManajemenAkun() {
  const { user, getUsers, deleteUser, register, updateUser } = useAuth();
  const [userList, setUserList] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [currentUid, setCurrentUid] = useState<string>('');
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
    role: 'auditi' as UserRole
  });

  useEffect(() => {
    refreshUsers();
  }, []);

  const refreshUsers = async () => {
    setLoading(true);
    const users = await getUsers();
    setUserList(users);
    setLoading(false);
  };

  const handleAdd = () => {
    setModalMode('add');
    setFormData({
      name: '',
      username: '',
      password: '',
      role: 'auditi'
    });
    setIsModalOpen(true);
  };

  const handleEdit = (user: User) => {
    setModalMode('edit');
    setCurrentUid(user.uid);
    setFormData({
      name: user.name,
      username: user.username,
      password: '', // Password empty by default for edit
      role: user.role
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (uid: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus user ini?')) {
      await deleteUser(uid);
      refreshUsers();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (modalMode === 'add') {
      if (!formData.username || !formData.password || !formData.name) {
        alert('Mohon lengkapi semua data');
        return;
      }
      const success = await register(formData.username, formData.password, formData.name, formData.role);
      if (success) {
        setIsModalOpen(false);
        refreshUsers();
      } else {
        alert('Gagal menambah user. Username mungkin sudah digunakan.');
      }
    } else {
      // Edit mode
      await updateUser(currentUid, {
        name: formData.name,
        role: formData.role,
        password: formData.password || undefined // Only update password if provided
      });
      setIsModalOpen(false);
      refreshUsers();
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="p-6 text-center text-red-600">
        <Shield size={48} className="mx-auto mb-4" />
        <h2 className="text-2xl font-bold">Akses Ditolak</h2>
        <p>Hanya Admin yang dapat mengakses halaman ini.</p>
      </div>
    );
  }

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-700';
      case 'p2mpp': return 'bg-blue-100 text-blue-700';
      case 'auditor': return 'bg-orange-100 text-orange-700';
      case 'senat': return 'bg-yellow-100 text-yellow-700';
      case 'auditi': return 'bg-green-100 text-green-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="p-6 relative">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="text-blue-600" />
            Manajemen Akun
          </h1>
          <p className="text-slate-500">Kelola pengguna sistem SPMI</p>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} />
          Tambah Akun
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Nama Lengkap</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Username</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Role</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-slate-500">Memuat data user...</td>
                </tr>
              ) : userList.map((u) => (
                <tr key={u.uid} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-800">{u.name}</td>
                  <td className="py-3 px-4 text-slate-600">{u.username}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRoleColor(u.role)}`}>
                      {u.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {u.username !== 'admin' && ( // Prevent editing/deleting main admin
                        <>
                          <button 
                            onClick={() => handleEdit(u)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit User"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={() => handleDelete(u.uid)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Hapus User"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">
                {modalMode === 'add' ? 'Tambah User Baru' : 'Edit User'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
                <input
                  type="text"
                  required
                  disabled={modalMode === 'edit'} // Disable username edit
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-slate-100 disabled:text-slate-500"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                />
                {modalMode === 'edit' && <p className="text-xs text-slate-400 mt-1">Username tidak dapat diubah</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {modalMode === 'add' ? 'Password' : 'Password Baru (Opsional)'}
                </label>
                <input
                  type="password"
                  required={modalMode === 'add'}
                  placeholder={modalMode === 'edit' ? 'Kosongkan jika tidak ingin mengubah' : ''}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value as UserRole})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option value="auditi">Auditi</option>
                  <option value="p2mpp">P2MPP</option>
                  <option value="auditor">Auditor</option>
                  <option value="senat">Senat</option>
                  <option value="pimpinan">Pimpinan</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex justify-center items-center gap-2"
                >
                  <Save size={18} />
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}