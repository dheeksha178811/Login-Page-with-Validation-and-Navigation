import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AuthProvider, { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

const MainApp = () => {
  const { login } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/" element={<Login login={login} />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <MainApp />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
