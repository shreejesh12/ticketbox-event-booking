import type { ReactNode } from 'react';

interface FieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}

export default function Field({ label, htmlFor, hint, children }: FieldProps) {
  return (
    <label className="block" htmlFor={htmlFor}>
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500 dark:text-ink-300">
        {label}
      </span>
      {children}
      {hint ? <span className="mt-1.5 block text-xs text-ink-400 dark:text-ink-400">{hint}</span> : null}
    </label>
  );
}
