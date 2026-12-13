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
      eyebrow="YOUR NEXT EXPERIENCE"
      headline="Make an account, keep your seats."
      blurb="One account for every booking, ticket and cancellation. Browse the catalogue before creating an account."
    >
      <p className="eyebrow font-mono text-brand-700">JOIN TICKETBOX</p>
      <h2 className="mt-1 font-sans text-2xl font-semibold tracking-tight">Create your account</h2>
      <p className="mt-1 text-sm text-ink-500">It takes a minute, then you can book.</p>

      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <Field label="Full name">
          <input
            className="input"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
          />
        </Field>

        <Field label="Email">
          <input
            className="input"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </Field>

        <Field label="Password" hint="At least 8 characters">
          <input
            className="input"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            minLength={8}
            required
          />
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

      <p className="mt-4 text-center text-sm text-ink-500">
        Already have an account?{' '}
        <Link to="/login" state={{ from }} className="font-semibold text-brand-700 underline-offset-2 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
