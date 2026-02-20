import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNovel } from '@/context/NovelContext';
import { Lock } from 'lucide-react';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAdmin, user } = useNovel();
  const navigate = useNavigate();

  if (user && isAdmin) {
    navigate('/admin/dashboard', { replace: true });
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      // Wait a moment for role check
      setTimeout(() => navigate('/admin/dashboard', { replace: true }), 500);
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm animate-fade-in">
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-card">
            <Lock size={24} className="text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold font-heading">Admin Access</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in with admin credentials</p>
        </div>

        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-ring mb-3"
          autoFocus
        />
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          className={`w-full rounded-xl border bg-secondary px-4 py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-ring ${error ? 'border-destructive' : 'border-border'}`}
        />
        {error && <p className="mt-2 text-xs text-destructive">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
        >
          {loading ? 'Signing in...' : 'Login'}
        </button>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-3 w-full py-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Back to Home
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
