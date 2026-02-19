import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import UserSelection from './pages/UserSelection';
import Dashboard from './pages/Dashboard';
import { DietProvider } from './context/DietContext';

function App() {
  return (
    <DietProvider>
      <Router>
        <Routes>
          <Route path="/" element={<UserSelection />} />
          <Route path="/dashboard/:userId" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </DietProvider>
  );
}

export default App;
