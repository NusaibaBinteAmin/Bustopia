import { Navigate } from "react-router-dom";

export function ProtectedRoute({ children }) {
  const user = sessionStorage.getItem('user');
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
} 