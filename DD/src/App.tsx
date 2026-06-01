import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Landing from './components/Landing';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Upload from './components/Upload';
import Browse from './components/Browse';
import ResourceDetails from './components/ResourceDetails';
import Admin from './components/Admin';
import Layout from './components/Layout';

const ProtectedRoute = ({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center font-poppins text-primary">Loading...</div>;
  if (!user) return <Navigate to="/auth" />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" />;

  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="auth" element={<Auth />} />
            <Route path="dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
            <Route path="upload" element={
              <ProtectedRoute><Upload /></ProtectedRoute>
            } />
            <Route path="browse" element={
              <ProtectedRoute><Browse /></ProtectedRoute>
            } />
            <Route path="resource/:id" element={
              <ProtectedRoute><ResourceDetails /></ProtectedRoute>
            } />
            <Route path="admin" element={
              <ProtectedRoute adminOnly><Admin /></ProtectedRoute>
            } />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
