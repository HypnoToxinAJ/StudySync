import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Modal } from '../components/common/Modal';
import { useData } from '../context/DataContext';
import { Brand } from '../components/common/Brand';
import { WorkspacePreview } from '../components/auth/WorkspacePreview';
import '../styles/auth.css';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export const AuthPage = () => {
  const { user, login, register, loginWithGoogle, loginAsDemo, forgotPassword } = useAuth();
  const { refreshData } = useData();
  const openDemo = () => {
    loginAsDemo();
    refreshData();
  };
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isRegister, setIsRegister] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    university: 'Chittagong University of Engineering & Technology',
    department: 'Computer Science & Engineering',
    semester: '5th Semester'
  });

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);
    try {
      if (isRegister) await register(form);
      else await login(form.email, form.password);
    } catch (error) {
      setErrorMessage(error.message || 'Authentication failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage('');
    setIsSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (error) {
      setErrorMessage(error.message || 'Google sign-in failed.');
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    setErrorMessage('');
    try {
      await forgotPassword(forgotEmail);
      setForgotSent(true);
    } catch (error) {
      setErrorMessage(error.message || 'Unable to send a reset link.');
    }
  };

  if (user && user.isLoggedIn) return <Navigate to="/" replace />;

  return (
    <div className="auth-page">
      <header className="auth-header">
        <Brand />
        <button type="button" className="auth-demo" onClick={openDemo}>Explore demo <ArrowUpRight size={15} /></button>
      </header>
      <main className="auth-layout">
        <section className="auth-form-side" aria-labelledby="auth-title">
          <div className="auth-form-wrap">
            <h1 id="auth-title">{isRegister ? 'Create an account' : 'Welcome back.'}</h1>
            <p>{isRegister ? 'Set up your student workspace.' : 'Sign in to your StudySync workspace.'}</p>
            <form onSubmit={handleSubmit} className="auth-form">
              {errorMessage && <div role="alert" className="auth-error">{errorMessage}</div>}
              {isRegister && <div className="auth-field">
                <label htmlFor="student-name">Full name</label>
                <input id="student-name" autoComplete="name" className="auth-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>}
              <div className="auth-field"><label htmlFor="student-email">Student email or username</label>
                <input id="student-email" autoComplete="username" className="auth-input" placeholder="student@university.edu" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div className="auth-field">
                <div className="auth-field-label"><label htmlFor="student-password">Password</label>
                  {!isRegister && <button type="button" className="auth-link" onClick={() => setIsForgotPasswordOpen(true)}>Forgot password?</button>}
                </div>
                <input id="student-password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} placeholder="Enter your password" className="auth-input" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
              </div>
              <button type="submit" disabled={isSubmitting} className="auth-primary">
                {isSubmitting ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'} <ArrowRight size={16} />
              </button>
            </form>
            <div className="auth-or">or</div>
            <button type="button" onClick={handleGoogleLogin} disabled={isSubmitting} className="auth-secondary">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4">
            <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4Z" />
            <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1a5.8 5.8 0 0 1-5.4-4H3.3v2.6A10 10 0 0 0 12 22Z" />
            <path fill="#FBBC05" d="M6.6 14a6 6 0 0 1 0-4V7.4H3.3a10 10 0 0 0 0 9.2L6.6 14Z" />
            <path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.8A9.7 9.7 0 0 0 3.3 7.4L6.6 10A5.8 5.8 0 0 1 12 5.9Z" />
          </svg>
              Continue with Google
            </button>
            <div className="auth-switch">{isRegister ? 'Already have an account?' : 'New to StudySync?'}{' '}
              <button type="button" className="auth-link" onClick={() => setIsRegister(!isRegister)}>{isRegister ? 'Sign in' : 'Create an account'}</button>
            </div>
            {isRegister && (
              <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                By creating an account, you agree to the{' '}
                <a className="auth-link" href="/terms-and-conditions">Terms and Conditions</a>{' '}
                and <a className="auth-link" href="/privacy-policy">Privacy Policy</a>.
              </p>
            )}
          </div>
        </section>
        <WorkspacePreview onExplore={openDemo} />
      </main>

      {/* Forgot Password Modal */}
      <Modal isOpen={isForgotPasswordOpen} onClose={() => setIsForgotPasswordOpen(false)} title="Reset Password">
        <div className="space-y-4">
          {forgotSent ? (
            <div className="p-4 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs font-semibold">
              If an account exists for {forgotEmail}, a reset link is on its way.
            </div>
          ) : (
            <>
              <p className="text-sm text-slate-600 dark:text-slate-300">Enter your student email address to receive a password reset link.</p>
              <input
                aria-label="Email for password reset"
                type="email"
                placeholder="student@university.edu"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                className="auth-input"
              />
              <button
                onClick={handleForgotPassword}
                disabled={!forgotEmail}
                className="w-full py-2.5 bg-brand-600 text-white text-xs font-bold rounded-xl"
              >
                Send Reset Link
              </button>
            </>
          )}
        </div>
      </Modal>

    </div>
  );
};
