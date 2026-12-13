import { useEffect, useState, type FormEvent } from 'react';
import AccountNavigation from '../components/AccountNavigation';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setName(user?.name ?? '');
    setPhone(user?.phone ?? '');
  }, [user]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await updateProfile({ name, phone });
      showToast('Profile updated', 'success');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not update your profile');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="space-y-4">
        <div className="card">
<<<<<<< HEAD
          <p className="eyebrow text-ink-700 dark:text-ink-300">MY ACCOUNT</p>
=======
          <p className="eyebrow text-brand-600 dark:text-brand-300">MY ACCOUNT</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          <p className="mt-2 truncate font-semibold">{user?.name}</p>
          <p className="mt-1 truncate text-xs text-ink-500 dark:text-ink-300">{user?.email}</p>
        </div>
        <AccountNavigation />
      </aside>
      <section className="card">
<<<<<<< HEAD
        <p className="eyebrow text-ink-700 dark:text-ink-300">PERSONAL DETAILS</p>
=======
        <p className="eyebrow text-brand-600 dark:text-brand-300">PERSONAL DETAILS</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        <h1 className="mt-1 font-display text-3xl">My profile</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">Update the details associated with your TicketBox account.</p>
        {error ? <p role="alert" className="mt-5 rounded-xl bg-danger-500/10 px-4 py-3 text-sm text-danger-500 dark:text-danger-300">{error}</p> : null}
        <form className="mt-6 max-w-2xl space-y-5" onSubmit={(event) => void save(event)}>
          <label className="block text-sm font-medium">
            Full name
            <input className="input mt-2" autoComplete="name" required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="block text-sm font-medium">
            Email address
            <input className="input mt-2 bg-ink-50 text-ink-500 dark:bg-ink-900 dark:text-ink-300" type="email" autoComplete="email" value={user?.email ?? ''} readOnly />
            <span className="mt-1 block text-xs font-normal text-ink-400">Email changes are not enabled for this demo account.</span>
          </label>
          <label className="block text-sm font-medium">
            Phone number
            <input className="input mt-2" type="tel" autoComplete="tel" maxLength={30} placeholder="+1 555 0100" value={phone} onChange={(event) => setPhone(event.target.value)} />
          </label>
          <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
        </form>
      </section>
    </div>
  );
}
