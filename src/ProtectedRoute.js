import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  // ✅ If no user is logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ✅ If user role is not allowed, redirect to unauthorized page
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // ✅ If everything is fine, render the protected content
  return children;
};

export default ProtectedRoute;
