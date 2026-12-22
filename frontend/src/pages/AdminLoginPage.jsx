import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import usePageMeta from '../hooks/usePageMeta';

export default function AdminLoginPage() {
  usePageMeta({ title: 'Admin Login | Zynovate Technologies', robots: 'noindex, nofollow' });
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Check your credentials and backend server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 zyn-grid-bg">
      <div className="w-full max-w-md zyn-card rounded-3xl p-8 shadow-soft space-y-6">
        <div className="text-center space-y-3">
          <img
            src="/assets/logo-96.png"
            alt="Zynovate Technologies"
            className="w-16 h-16 mx-auto rounded-2xl shadow-soft"
          />
          <div>
            <h1 className="font-display font-bold text-2xl text-zyn-ink">Admin Portal</h1>
            <p className="text-xs text-zyn-blue tracking-widest uppercase mt-1">
              ZYNOVATE TECHNOLOGIES CMS
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zyn-body mb-1.5">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-zyn-blue absolute left-3.5 top-3.5" />
              <input
                required
                type="email"
                placeholder="Admin email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-zyn-mist border border-zyn-blue/30 text-sm text-zyn-ink focus:outline-none focus:border-zyn-blue"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zyn-body mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zyn-blue absolute left-3.5 top-3.5" />
              <input
                required
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-zyn-mist border border-zyn-blue/30 text-sm text-zyn-ink focus:outline-none focus:border-zyn-blue"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-300 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full zyn-btn-primary py-3 rounded-xl font-bold text-white shadow-soft disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-zyn-muted hover:text-zyn-blue">
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
