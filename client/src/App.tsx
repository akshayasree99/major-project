import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { SocketProvider } from './socket/socketContext';
import { Navbar } from './components/Navbar';
import { WomanDashboard } from './pages/WomanDashboard';
import { PoliceDashboard } from './pages/PoliceDashboard';
import { FamilyDashboard } from './pages/FamilyDashboard';
import { SafeMapPage } from './pages/SafeMapPage';
import { AdminPage } from './pages/AdminPage';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col justify-between font-sans">
            <div>
              <Navbar />
              <main>
                <Routes>
                  <Route path="/login" element={<Navigate to="/" replace />} />
                  <Route path="/signin" element={<Navigate to="/" replace />} />
                  <Route path="/register" element={<Navigate to="/" replace />} />
                  <Route path="/signup" element={<Navigate to="/" replace />} />
                  <Route path="/" element={<WomanDashboard />} />
                  <Route path="/police/dashboard" element={<PoliceDashboard />} />
                  <Route path="/family/dashboard" element={<FamilyDashboard />} />
                  <Route path="/safemap" element={<SafeMapPage />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>

            <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
              <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                <span>SafeHer &copy; 2026 — Public Safety &amp; CAD Emergency Dispatch Platform.</span>
                <span className="text-[11px] text-slate-400">Authorized for Emergency Response &amp; Victim Safety Surveillance.</span>
              </div>
            </footer>
          </div>
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
};
