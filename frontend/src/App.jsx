import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BrowseCars from './pages/BrowseCars';
import CarDetail from './pages/CarDetail';
import SellerDashboard from './pages/SellerDashboard';
import ListCar from './pages/ListCar';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ display:'flex', justifyContent:'center', alignItems:'center', minHeight:'80vh' }}><div className="spinner" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
};

const AppRoutes = () => {
  const { user } = useAuth();
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={user ? <Navigate to={user.role === 'seller' ? '/dashboard' : '/browse'} /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to={user.role === 'seller' ? '/dashboard' : '/browse'} /> : <Register />} />
        <Route path="/browse" element={<BrowseCars />} />
        <Route path="/car/:id" element={<CarDetail />} />
        <Route path="/dashboard" element={
          <ProtectedRoute role="seller">
            <SellerDashboard />
          </ProtectedRoute>
        } />
        <Route path="/list-car" element={
          <ProtectedRoute role="seller">
            <ListCar />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

const App = () => (
  <AuthProvider>
    <AppRoutes />
  </AuthProvider>
);

export default App;
