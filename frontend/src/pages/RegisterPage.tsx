import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { authReturnTo } from '../lib/bookingGate';
import SocialSignIn from '../components/SocialSignIn';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const from = authReturnTo(useLocation().state);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      await register(name.trim(), email.trim(), password);
      navigate(from, { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not create the account');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
<<<<<<< HEAD
    >
      <p className="eyebrow font-mono text-brand-600 dark:text-brand-400">JOIN TICKETBOX</p>
=======
      eyebrow="YOUR NEXT EXPERIENCE"
      headline="Make an account, keep your seats."
      blurb="One account for every booking, ticket and cancellation. Browse the catalogue before creating an account."
    >
      <p className="eyebrow font-mono text-brand-700">JOIN TICKETBOX</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      <h2 className="mt-1 font-sans text-2xl font-semibold tracking-tight">Create your account</h2>
      <p className="mt-1 text-sm text-ink-500">It takes a minute, then you can book.</p>

      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
<<<<<<< HEAD
        <Field label="Full name" htmlFor="register-name"><span className="auth-input-wrap"><span className="auth-field-icon" aria-hidden="true">♙</span>
          <input
            id="register-name"
=======
        <Field label="Full name">
          <input
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            className="input"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
<<<<<<< HEAD
          /></span>
        </Field>

        <Field label="Email" htmlFor="register-email"><span className="auth-input-wrap"><span className="auth-field-icon" aria-hidden="true">✉</span>
          <input
            id="register-email"
=======
          />
        </Field>

        <Field label="Email">
          <input
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            className="input"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
<<<<<<< HEAD
          /></span>
        </Field>

        <Field label="Password" htmlFor="register-password" hint="At least 8 characters"><span className="auth-input-wrap"><span className="auth-field-icon" aria-hidden="true">⌑</span>
          <input
            id="register-password"
=======
          />
        </Field>

        <Field label="Password" hint="At least 8 characters">
          <input
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            className="input"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            minLength={8}
            required
<<<<<<< HEAD
          /></span>
=======
          />
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        </Field>

        {error ? (
          <p className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm font-medium text-danger-500 ring-1 ring-danger-500/20">
            {error}
          </p>
        ) : null}

        <button type="submit" className="btn-primary w-full py-2.5" disabled={busy}>
          {busy ? 'Creating…' : 'Create account'}
        </button>
      </form>

      <SocialSignIn />

<<<<<<< HEAD
      <p className="mt-4 text-center text-sm text-ink-500 dark:text-ink-300">
        Already have an account?{' '}
        <Link to="/login" state={{ from }} className="font-semibold text-brand-600 underline-offset-2 hover:underline dark:text-brand-400">
=======
      <p className="mt-4 text-center text-sm text-ink-500">
        Already have an account?{' '}
        <Link to="/login" state={{ from }} className="font-semibold text-brand-700 underline-offset-2 hover:underline">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
