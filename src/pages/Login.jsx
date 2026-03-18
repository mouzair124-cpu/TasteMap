import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { validateLogin } from '../utils/validators.js';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import { useApp } from '../context/AppContext.jsx';

export default function Login() {
  const { login, isAuthLoading } = useAuth();
  const { dispatch } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateLogin(form);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    try {
      await login(form);
      dispatch({ type: 'UI_SHOW_TOAST', payload: { text: 'Welcome back! 👋', type: 'success' } });
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-warm-bg dark:bg-dark-bg">
      <div className="w-full max-w-sm">
        {/* Hero header */}
        <div className="rounded-2xl overflow-hidden mb-4 bg-gradient-to-br from-dark-bg via-stone-800 to-stone-700">
          <div className="px-6 pt-8 pb-7 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent to-accent-light flex items-center justify-center shadow-warm-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 11l19-9-9 19-2-8-8-2z"/>
                </svg>
              </div>
              <h1 className="font-heading font-bold text-3xl text-stone-100 tracking-tight">
                Taste<span className="text-accent-light">map</span>
              </h1>
            </div>
            <p className="font-heading italic text-stone-400 text-sm">Discover extraordinary meals.</p>
          </div>
        </div>
        <div className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-card border border-stone-100 dark:border-dark-border">
          <form onSubmit={handleSubmit} className="space-y-4">
            {serverError && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm">
                {serverError}
              </div>
            )}
            <Input
              label="Username"
              value={form.username}
              onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
              placeholder="foodie_jane"
              error={errors.username}
              autoComplete="username"
            />
            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
              placeholder="••••••••"
              error={errors.password}
              autoComplete="current-password"
            />
            <Button type="submit" variant="primary" disabled={isAuthLoading} className="w-full">
              {isAuthLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
          <div className="mt-4 p-3 bg-stone-50 dark:bg-dark-bg rounded-lg text-xs text-gray-500 dark:text-gray-400">
            <p className="font-medium mb-1">Demo accounts:</p>
            <p>foodie_jane / password123</p>
            <p>chef_marco / pasta2024</p>
            <p>tokyo_eats / ramen123</p>
          </div>
        </div>
        <p className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?{' '}
          <Link to="/signup" className="text-accent font-semibold hover:text-orange-600">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
