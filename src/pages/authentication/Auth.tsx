import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { PrimaryButton } from '../../components/common/Buttons';

export default function Auth() {
  const navigate = useNavigate();
  const { setIsAuthenticated, updateUserProfile } = useApp();
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'forgot') {
      setMessage('Password reset instructions would be sent if connected to a live backend.');
      return;
    }
    if (name.trim()) {
      updateUserProfile({ name: name.trim(), email });
    } else if (email.trim()) {
      updateUserProfile({ email });
    }
    setIsAuthenticated(true);
    navigate('/profile');
  };

  return (
    <AppLayout hideBottomNav>
      <AppHeader
        title={mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Create Account' : 'Reset Password'}
        subtitle="NG Town Car"
      />

      <div className="p-4">
        <form
          onSubmit={handleSubmit}
          className="space-y-3 rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm"
        >
          {message && <p className="text-xs font-medium text-[#B9A477]">{message}</p>}
          {mode === 'signup' && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
          )}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
          />
          {mode !== 'forgot' && (
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#B9A477]"
            />
          )}

          <PrimaryButton type="submit">
            {mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Sign Up' : 'Send Reset Link'}
          </PrimaryButton>

          <div className="flex items-center justify-between pt-2 text-xs text-[#777777]">
            {mode !== 'login' && (
              <button type="button" onClick={() => setMode('login')} className="text-[#B9A477] font-medium">
                Back to Sign In
              </button>
            )}
            {mode === 'login' && (
              <>
                <button type="button" onClick={() => setMode('signup')} className="text-[#B9A477] font-medium">
                  Create Account
                </button>
                <button type="button" onClick={() => setMode('forgot')} className="text-[#777777]">
                  Forgot Password?
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
