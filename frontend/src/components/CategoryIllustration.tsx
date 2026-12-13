import { useId } from 'react';

export type ExploreCategoryId =
  | 'music'
  | 'nightlife'
  | 'sports'
  | 'performances'
  | 'fests'
  | 'food'
  | 'social'
  | 'screenings'
  | 'fitness'
  | 'conferences';

const backgrounds: Record<ExploreCategoryId, string> = {
  music: 'from-white to-indigo-100',
  nightlife: 'from-white to-amber-50',
  sports: 'from-white to-orange-100',
  performances: 'from-white to-orange-100',
  fests: 'from-white to-rose-100',
  food: 'from-white to-amber-100',
  social: 'from-white to-orange-100',
  screenings: 'from-white to-cyan-100',
  fitness: 'from-white to-purple-100',
  conferences: 'from-white to-cyan-100',
};

export function categoryBackground(category: ExploreCategoryId): string {
  return backgrounds[category];
}

export default function CategoryIllustration({ category }: { category: ExploreCategoryId }) {
  const gradientId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const fill = (name: string) => `url(#${gradientId}-${name})`;

  return (
    <svg viewBox="0 0 140 140" aria-hidden="true" focusable="false" className="h-full w-full drop-shadow-[0_8px_5px_rgba(43,32,58,0.12)]">
      <defs>
        <linearGradient id={`${gradientId}-blue`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#92b1ff" />
          <stop offset="1" stopColor="#344fc1" />
        </linearGradient>
        <linearGradient id={`${gradientId}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffe17a" />
          <stop offset="1" stopColor="#f29b24" />
        </linearGradient>
        <linearGradient id={`${gradientId}-orange`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ff9a63" />
          <stop offset="1" stopColor="#e94724" />
        </linearGradient>
        <linearGradient id={`${gradientId}-purple`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#d0a6ff" />
          <stop offset="1" stopColor="#7851b7" />
        </linearGradient>
        <linearGradient id={`${gradientId}-teal`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#c5e8e7" />
          <stop offset="1" stopColor="#668b8b" />
        </linearGradient>
      </defs>

      <ellipse cx="70" cy="124" rx="43" ry="7" fill="#352b3c" opacity=".12" />

      {category === 'music' ? (
        <g>
          <path d="M43 32 91 37v71l-48-6z" fill={fill('blue')} />
          <path d="m43 32 11-8 47 5-10 8z" fill="#c6d5ff" />
          <path d="m91 37 10-8v68l-10 11z" fill="#3445a4" />
          <circle cx="66" cy="58" r="13" fill="#273978" stroke="#a9bfff" strokeWidth="4" />
          <circle cx="68" cy="58" r="5" fill="#526bc0" />
          <circle cx="68" cy="88" r="10" fill="#273978" stroke="#a9bfff" strokeWidth="4" />
          <circle cx="68" cy="88" r="3.5" fill="#526bc0" />
        </g>
      ) : null}

      {category === 'nightlife' ? (
        <g>
          <path d="M70 18v13" stroke="#f3a817" strokeWidth="2" />
          <circle cx="70" cy="70" r="34" fill={fill('gold')} />
          <path d="M38 61c18 5 46 5 64 0M40 80c18-5 42-5 60 0M70 36c-13 18-13 48 0 68m0-68c13 18 13 48 0 68" fill="none" stroke="#fff4b1" strokeWidth="3" opacity=".75" />
          <path d="M48 43c11 9 15 18 15 27s-4 18-15 27m44-54C81 52 77 61 77 70s4 18 15 27" fill="none" stroke="#e9a324" strokeWidth="2" opacity=".8" />
          <circle cx="58" cy="56" r="3" fill="white" opacity=".8" />
        </g>
      ) : null}

      {category === 'sports' ? (
        <g>
          <path d="M45 37h50l-5 34c-2 14-10 22-20 22S52 85 50 71z" fill={fill('gold')} stroke="#df8b22" strokeWidth="2" />
          <path d="M45 43H30c0 20 7 28 24 29m41-29h15c0 20-7 28-24 29" fill="none" stroke="#e99a31" strokeWidth="6" strokeLinecap="round" />
          <path d="M70 93v17m-18 4h36v-7H52z" fill="#b97728" />
          <path d="M57 42h25" stroke="#fff1bc" strokeWidth="4" strokeLinecap="round" opacity=".8" />
        </g>
      ) : null}

      {category === 'performances' ? (
        <g>
          <path d="M31 94c1-32 19-52 40-57 17 20 25 44 24 68z" fill={fill('orange')} />
          <path d="M39 94c3-24 15-41 31-50m-15 55c3-29 13-48 24-58m-9 60c4-26 10-42 17-49" fill="none" stroke="#ffd19e" strokeWidth="3" />
          {[48, 61, 74, 84].map((x, index) => (
            <circle key={x} cx={x} cy={76 - index * 6} r="4" fill="white" opacity=".9" />
          ))}
          <path d="M61 102c11 5 25 4 35-2" fill="none" stroke="#8f4e3b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="98" r="3" fill="#8f4e3b" />
        </g>
      ) : null}

      {category === 'fests' ? (
        <g>
          <path d="M70 24v-9l16 5-16 5" fill="#b149a7" />
          <path d="M70 28 28 103h84z" fill="#ffbd50" stroke="#ee7d68" strokeWidth="3" />
          <path d="M70 28 56 103h28z" fill="#ef6390" />
          <path d="M28 103h84l-8 9H37z" fill="#b95166" />
          <path d="M70 28v75m-21-38h42" stroke="#fff4d8" strokeWidth="3" opacity=".9" />
          <path d="M56 103c1-15 6-22 14-22s13 7 14 22" fill="#582c55" />
        </g>
      ) : null}

      {category === 'food' ? (
        <g>
          <path d="M36 88c2-20 15-35 34-39 19 4 32 19 34 39z" fill={fill('gold')} />
          <path d="M28 91h84v9H28z" rx="4" fill="#d79c43" />
          <rect x="64" y="39" width="12" height="8" rx="4" fill="#f3bd51" />
          <path d="M40 89h60" stroke="#fff1bc" strokeWidth="3" strokeLinecap="round" opacity=".8" />
          <path d="M103 54h8l6 30h-8z" fill="#f3ba65" opacity=".8" />
          <path d="m105 54 3-10m4 10 5-9" stroke="#db7347" strokeWidth="2" />
        </g>
      ) : null}

      {category === 'social' ? (
        <g>
          <path d="m38 39 28 8-12 38c-3 9-14 11-20 4-4-5-3-10-1-16z" fill={fill('orange')} />
          <path d="m75 45 27-9 10 35c2 8-1 14-7 17-7 4-16 0-19-8z" fill="#ff754d" />
          <path d="m45 82-6 28m17-5-17-1m49-20 6 29m-16-3 17-1" stroke="#b94f39" strokeWidth="4" strokeLinecap="round" />
          <path d="m39 44 23 7m20 1 23-8" stroke="#ffe0bd" strokeWidth="3" opacity=".9" />
          <path d="M66 31v10m8-13v10" stroke="#f4a031" strokeWidth="2" />
        </g>
      ) : null}

      {category === 'screenings' ? (
        <g>
          <path d="M35 69h62v37H35z" fill={fill('teal')} />
          <path d="M43 61h45v10H43z" fill="#d7e8e8" />
          <circle cx="97" cy="83" r="19" fill="#a8e8ed" stroke="#5b9eaa" strokeWidth="5" />
          <circle cx="97" cy="83" r="9" fill="#62c6d2" />
          <path d="M40 75h14m-14 8h14m-14 8h14m-14 8h14" stroke="#7b9b9e" strokeWidth="3" />
          <path d="M88 61V48m15 15 8-7" stroke="#79aeb1" strokeWidth="3" />
        </g>
      ) : null}

      {category === 'fitness' ? (
        <g transform="rotate(-24 70 72)">
          <rect x="34" y="66" width="72" height="9" rx="4.5" fill="#b8a0d7" />
          <rect x="26" y="51" width="13" height="39" rx="6" fill={fill('purple')} />
          <rect x="39" y="45" width="13" height="51" rx="6" fill="#8c68bc" />
          <rect x="92" y="45" width="13" height="51" rx="6" fill="#8c68bc" />
          <rect x="105" y="51" width="13" height="39" rx="6" fill={fill('purple')} />
          <path d="M30 58h5m8 0h5m47 0h5m8 0h5" stroke="#e9dcff" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : null}

      {category === 'conferences' ? (
        <g>
          <path d="M42 54h56v57H42z" fill={fill('teal')} />
          <path d="M35 48h70v9H35z" fill="#607b7c" />
          <path d="M34 111h72v8H34z" fill="#476264" />
          <path d="M55 48V33m30 15V33" stroke="#607b7c" strokeWidth="3" />
          <path d="M50 33c0-6 10-6 10 0m20 0c0-6 10-6 10 0" fill="none" stroke="#607b7c" strokeWidth="2" />
          <path d="M51 67h38" stroke="#d7eeee" strokeWidth="3" opacity=".8" />
        </g>
      ) : null}
    </svg>
  );
}
