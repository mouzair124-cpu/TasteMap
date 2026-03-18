import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { validateSignup } from '../utils/validators.js';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import { useApp } from '../context/AppContext.jsx';

export default function Signup() {
  const { signup, isAuthLoading } = useAuth();
  const { dispatch } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', displayName: '', password: '', confirmPassword: '', bio: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateSignup(form);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    try {
      await signup(form);
      dispatch({ type: 'UI_SHOW_TOAST', payload: { text: 'Welcome to Tastemap! 🎉', type: 'success' } });
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-warm-bg dark:bg-dark-bg">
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
            <p className="font-heading italic text-stone-400 text-sm">Join a community of food explorers.</p>
          </div>
        </div>
        <div className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-card border border-stone-100 dark:border-dark-border">
          <form onSubmit={handleSubmit} className="space-y-4">
            {serverError && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm">
                {serverError}
              </div>
            )}
            <Input label="Username" value={form.username} onChange={e => setForm(p => ({ ...p, username: e.target.value }))} placeholder="your_username" error={errors.username} />
            <Input label="Display Name" value={form.displayName} onChange={e => setForm(p => ({ ...p, displayName: e.target.value }))} placeholder="Your Name" error={errors.displayName} />
            <Input label="Bio (optional)" value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} placeholder="Tell us about yourself..." />
            <Input label="Password" type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder="••••••••" error={errors.password} />
            <Input label="Confirm Password" type="password" value={form.confirmPassword} onChange={e => setForm(p => ({ ...p, confirmPassword: e.target.value }))} placeholder="••••••••" error={errors.confirmPassword} />
            <Button type="submit" variant="primary" disabled={isAuthLoading} className="w-full">
              {isAuthLoading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>
        </div>
        <p className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="text-accent font-semibold hover:text-orange-600">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
