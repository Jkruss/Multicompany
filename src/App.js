import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import AdminDashboard from './pages/AdminDashboard';
import Market from './pages/Market'; // Importamos el nuevo componente Market
import Orders from './pages/Orders';
import Users from './pages/Users';
import SettingsPage from './pages/Settings';

export default function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/market" element={<Market />} /> {/* Ruta para el Market */}
              <Route path="/admin/orders" element={<Orders />} />
              <Route path="/admin/users" element={<Users />} />
              <Route path="/admin/settings" element={<SettingsPage />} />
              <Route path="*" element={<AdminDashboard />} /> {/* Ruta por defecto */}
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}