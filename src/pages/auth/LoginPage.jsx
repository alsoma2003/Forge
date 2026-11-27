import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Flame, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const result = login(email, password);
      if (result.success) {
        navigate(result.role === 'trainer' ? '/trainer' : '/client');
      } else {
        setError(result.error);
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-forge-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-forge-accent/10 rounded-2xl mb-4">
            <Flame className="w-8 h-8 text-forge-accent" />
          </div>
          <h1 className="text-3xl font-bold text-forge-text tracking-tight">FORGE</h1>
          <p className="text-forge-muted text-sm mt-1">Build. Track. Evolve.</p>
        </div>

        {/* Login Form */}
        <div className="bg-forge-card border border-forge-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-forge-text mb-1">Welcome back</h2>
          <p className="text-forge-muted text-sm mb-6">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-forge-muted mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-forge-surface border border-forge-border rounded-xl px-4 py-3 text-forge-text placeholder-forge-muted/50 focus:outline-none focus:border-forge-accent/50 focus:ring-1 focus:ring-forge-accent/25 transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-forge-muted mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-forge-surface border border-forge-border rounded-xl px-4 py-3 pr-11 text-forge-text placeholder-forge-muted/50 focus:outline-none focus:border-forge-accent/50 focus:ring-1 focus:ring-forge-accent/25 transition-colors"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-forge-muted hover:text-forge-text transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-forge-danger/10 border border-forge-danger/20 rounded-xl px-4 py-3 text-sm text-forge-danger">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-forge-accent text-forge-bg font-semibold rounded-xl px-4 py-3 hover:bg-forge-accent/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-xs text-forge-muted mt-5">
            Forgot password?{' '}
            <button className="text-forge-accent hover:underline">Reset here</button>
          </p>
        </div>

        {/* Demo credentials */}
        <div className="mt-6 bg-forge-surface border border-forge-border rounded-2xl p-4">
          <p className="text-xs font-medium text-forge-muted mb-2">Demo Accounts</p>
          <div className="space-y-1.5 text-xs text-forge-muted">
            <p><span className="text-forge-text">Trainer:</span> coach@forgefit.com / forge2024</p>
            <p><span className="text-forge-text">Client:</span> alex@email.com / client123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
