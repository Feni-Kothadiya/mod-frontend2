import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ModsList from './pages/ModsList';
import ModForm from './pages/ModForm';
import Categories from './pages/Categories';
import Banners from './pages/Banners';
import Reports from './pages/Reports';
import Campaigns from './pages/Campaigns';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { AuthProvider, useAuth } from './api/auth';

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes — no auth required */}
          <Route path="/login" element={<Login />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* Protected routes */}
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="mods" element={<ModsList />} />
            <Route path="mods/new" element={<ModForm />} />
            <Route path="mods/:id/edit" element={<ModForm />} />
            <Route path="categories" element={<Categories />} />
            <Route path="banners" element={<Banners />} />
            <Route path="reports" element={<Reports />} />
            <Route path="campaigns" element={<Campaigns />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
