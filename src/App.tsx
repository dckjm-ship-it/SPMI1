import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Sidebar from './components/Sidebar';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import ManajemenAkun from './pages/ManajemenAkun';
import Penetapan from './pages/ppepp/Penetapan';
import Pelaksanaan from './pages/ppepp/Pelaksanaan';
import Evaluasi from './pages/ppepp/Evaluasi';
import Pengendalian from './pages/ppepp/Pengendalian';
import Peningkatan from './pages/ppepp/Peningkatan';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Auth />} />
            
            <Route path="/" element={
              <ProtectedRoute>
                <Sidebar />
              </ProtectedRoute>
            }>
              <Route index element={<Dashboard />} />
              <Route path="penetapan" element={<Penetapan />} />
              <Route path="pelaksanaan" element={<Pelaksanaan />} />
              <Route path="evaluasi" element={<Evaluasi />} />
              <Route path="pengendalian" element={<Pengendalian />} />
              <Route path="peningkatan" element={<Peningkatan />} />
              <Route path="manajemen-akun" element={
                <AdminRoute>
                  <ManajemenAkun />
                </AdminRoute>
              } />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
