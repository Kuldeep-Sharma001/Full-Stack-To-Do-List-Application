import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  const login = localStorage.getItem('login');

  useEffect(() => {
    if (!login) {
      navigate('/login');
    }
  }, [login, navigate]);

  return login ? children : null;
}