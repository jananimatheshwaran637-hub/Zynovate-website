import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLoginPage() {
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
      <div className="w-full max-w-md zyn-glass rounded-3xl p-8 shadow-glow space-y-6">
        <div className="text-center space-y-3">
          <img
            src="/assets/zynovate-logo.png"
            alt="Zynovate Technologies"
            className="w-16 h-16 mx-auto rounded-2xl shadow-glow"
          />
          <div>
            <h1 className="font-display font-bold text-2xl text-white">Admin Portal</h1>
            <p className="text-xs text-zyn-cyan tracking-widest uppercase mt-1">
              ZYNOVATE TECHNOLOGIES CMS
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-zyn-cyan absolute left-3.5 top-3.5" />
              <input
                required
                type="email"
                placeholder="Admin email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-zyn-navy/90 border border-zyn-cyan/30 text-sm text-white focus:outline-none focus:border-zyn-cyan"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zyn-cyan absolute left-3.5 top-3.5" />
              <input
                required
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-zyn-navy/90 border border-zyn-cyan/30 text-sm text-white focus:outline-none focus:border-zyn-cyan"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-xs text-red-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full zyn-btn-primary py-3 rounded-xl font-bold text-white shadow-glow disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-zyn-cyan">
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
