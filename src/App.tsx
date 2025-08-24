import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginScreen from './components/auth/LoginScreen';
import MainLayout from './components/layout/MainLayout';
import SharedAgentPage from './components/sharing/SharedAgentPage';
import { User } from './types';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <div className="h-screen bg-spotify-black text-white overflow-hidden">
            <Routes>
              <Route path="/login" element={<LoginScreen />} />
              <Route path="/shared-agent/:shareId" element={<SharedAgentPage />} />
              <Route path="/" element={<MainLayout />} />
              <Route path="/chat/:agentId" element={<MainLayout />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
