import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Brand } from '../components/common/Brand';
import '../styles/auth.css';
import { authService } from '../services/authService';

export const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async event => {
    event.preventDefault();
    if (password !== confirmation) {
      setError('The passwords do not match.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await authService.resetPassword({ password });
      navigate('/login', { replace: true });
    } catch (requestError) {
      setError(requestError.message || 'This reset link is invalid or expired.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page flex min-h-screen items-center justify-center p-5">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 space-y-5">
        <Brand />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Choose a new password</h1>
          <p className="mt-1 text-sm text-slate-600">Use at least 10 characters and avoid common passwords.</p>
        </div>
        {error && <div role="alert" className="auth-error">{error}</div>}
        <input type="password" value={password} onChange={event => setPassword(event.target.value)} minLength={10} required aria-label="New password" placeholder="New password" autoComplete="new-password" className="auth-input" />
        <input type="password" value={confirmation} onChange={event => setConfirmation(event.target.value)} minLength={10} required aria-label="Confirm password" placeholder="Confirm password" autoComplete="new-password" className="auth-input" />
        <button disabled={submitting} className="auth-primary">{submitting ? 'Updating…' : 'Update password'}</button>
        <Link to="/login" className="block text-center auth-link">Back to sign in</Link>
      </form>
    </div>
  );
};

export default ResetPasswordPage;
