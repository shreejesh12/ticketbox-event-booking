import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { authReturnTo } from '../lib/bookingGate';
import SocialSignIn from '../components/SocialSignIn';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const from = authReturnTo(location.state);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      await login(email.trim(), password, remember);
      navigate(from, { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not sign in');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell>
<<<<<<< HEAD
      <p className="eyebrow font-mono text-brand-600 dark:text-brand-400">WELCOME BACK</p>
      <h2 className="mt-1 font-sans text-3xl font-semibold leading-tight tracking-tight">Sign in</h2>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">Sign in when you’re ready to book or manage your tickets.</p>

      <form className="mt-5 space-y-4" onSubmit={onSubmit}>
        <Field label="Email" htmlFor="login-email">
          <span className="auth-input-wrap"><span className="auth-field-icon" aria-hidden="true">✉</span>
          <input id="login-email"
=======
      <p className="eyebrow font-mono text-brand-700">WELCOME BACK</p>
      <h2 className="mt-1 font-sans text-3xl font-semibold leading-tight tracking-tight">Sign in</h2>
      <p className="mt-1 text-sm text-ink-500">Sign in when you’re ready to book or manage your tickets.</p>

      <form className="mt-5 space-y-4" onSubmit={onSubmit}>
        <Field label="Email">
          <input
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            className="input"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
<<<<<<< HEAD
          /></span>
        </Field>

        <Field label="Password" htmlFor="login-password">
          <span className="auth-input-wrap"><span className="auth-field-icon" aria-hidden="true">⌑</span>
          <input id="login-password"
=======
          />
        </Field>

        <Field label="Password">
          <input
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            className="input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
<<<<<<< HEAD
          /></span>
        </Field>

        <div className="flex items-center justify-between gap-3">
=======
          />
        </Field>

>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        <label className="flex items-center gap-2 text-sm text-ink-600">
          <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-4 w-4 accent-brand-600" />
          Remember me on this device
        </label>
<<<<<<< HEAD
        </div>
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

        {error ? (
          <p className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm font-medium text-danger-500 ring-1 ring-danger-500/20">
            {error}
          </p>
        ) : null}

<<<<<<< HEAD
        <button type="submit" className="btn-primary w-full py-3" disabled={busy}>
=======
        <button type="submit" className="btn-primary w-full py-2.5" disabled={busy}>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <SocialSignIn />

<<<<<<< HEAD
      <p className="mt-4 text-center text-sm text-ink-500 dark:text-ink-300">
        New here?{' '}
        <Link to="/register" state={{ from }} className="font-semibold text-brand-600 underline-offset-2 hover:underline dark:text-brand-400">
=======
      <p className="mt-4 text-center text-sm text-ink-500">
        New here?{' '}
        <Link to="/register" state={{ from }} className="font-semibold text-brand-700 underline-offset-2 hover:underline">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          Create an account
        </Link>
      </p>

<<<<<<< HEAD
      <details className="mt-4 border-t border-dashed border-ink-200 pt-3 text-xs text-ink-500 dark:border-ink-700 dark:text-ink-300">
=======
      <details className="mt-4 border-t border-dashed border-ink-200 pt-3 text-xs text-ink-500">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        <summary className="cursor-pointer font-semibold text-ink-600">Demo accounts</summary>
        <p className="mt-2 font-mono">user@ticketbox.dev · User@12345</p>
        <p className="font-mono">admin@ticketbox.dev · Admin@12345</p>
      </details>
    </AuthShell>
  );
}
