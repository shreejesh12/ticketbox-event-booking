import { NavLink } from 'react-router-dom';

const links = [
  { to: '/profile', label: 'My profile' },
  { to: '/bookings', label: 'My bookings' },
  { to: '/account/saved-events', label: 'Saved events' },
  { to: '/account/payment-methods', label: 'Payment methods' },
  { to: '/account/settings', label: 'Settings' },
];

export default function AccountNavigation() {
  return (
<<<<<<< HEAD
    <nav aria-label="Account" className="account-navigation flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
=======
    <nav aria-label="Account" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      {links.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/bookings'}
          className={({ isActive }) =>
            `whitespace-nowrap rounded-xl px-4 py-3 text-sm font-medium transition ${
              isActive
<<<<<<< HEAD
                ? 'bg-brand-500 text-ink-950'
                : 'text-ink-600 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800'
=======
                ? 'bg-brand-400 text-ink-950'
                : 'text-ink-600 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-700/70'
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
