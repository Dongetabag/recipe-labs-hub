import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import RegisterForm from '../components/auth/RegisterForm';

export default function Register() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-recipe-bg flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-recipe-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-recipe-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Logo/Brand */}
      <div className="absolute top-8 left-8">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-recipe-accent rounded-lg flex items-center justify-center">
            <span className="text-2xl">🧪</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-recipe-text">Recipe Labs</h1>
            <p className="text-xs text-recipe-text-muted">Enterprise Hub</p>
          </div>
        </div>
      </div>

      {/* Register Form */}
      <div className="relative z-10">
        <RegisterForm />
      </div>
    </div>
  );
}
