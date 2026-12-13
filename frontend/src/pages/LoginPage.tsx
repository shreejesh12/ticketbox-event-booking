import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { authReturnTo } from '../lib/bookingGate';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const from = authReturnTo(location.state);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not sign in');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell fullBleed>
      <p className="eyebrow font-mono text-brand-700 dark:text-brand-300">Welcome back</p>
      <h1 className="mt-1 font-display text-[2rem] leading-tight tracking-tight">Sign in</h1>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">Sign in when you’re ready to book a seat or manage your tickets.</p>

      <form className="mt-5 space-y-4" onSubmit={onSubmit}>
        <Field label="Email">
          <input
            className="input"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </Field>

        <Field label="Password">
          <input
            className="input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </Field>

        {error ? (
          <p className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm font-medium text-danger-500 ring-1 ring-danger-500/20">
            {error}
          </p>
        ) : null}

        <button type="submit" className="btn-primary w-full py-2.5" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="mt-4 text-sm text-ink-500 dark:text-ink-300">
        New here?{' '}
        <Link to="/register" state={{ from }} className="font-semibold text-brand-600 underline-offset-2 hover:underline dark:text-brand-300">
          Create an account
        </Link>
      </p>

      <div className="mt-4 border-t border-dashed border-ink-300 pt-3 text-xs text-ink-500 dark:border-ink-600 dark:text-ink-300">
        <p className="eyebrow text-ink-600 dark:text-ink-200">Demo accounts</p>
        <p className="mt-1.5 font-mono">user@ticketbox.dev · User@12345</p>
        <p className="font-mono">admin@ticketbox.dev · Admin@12345</p>
      </div>
    </AuthShell>
  );
}
