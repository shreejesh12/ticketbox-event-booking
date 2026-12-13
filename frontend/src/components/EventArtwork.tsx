interface EventArtworkProps {
  category: string;
  title?: string;
  className?: string;
  showDetails?: boolean;
}

const artwork = {
  concert: {
    label: 'Concert',
    kicker: 'LIVE MUSIC',
    title: 'Find your rhythm',
    gradient: 'from-[#26100f] via-[#71302b] to-[#b56a32]',
    scene: 'concert',
  },
  sports: {
    label: 'Sports',
    kicker: 'GAME DAY',
    title: 'Feel the moment',
    gradient: 'from-[#121c15] via-[#385334] to-[#a28d42]',
    scene: 'sports',
  },
  theatre: {
    label: 'Theatre',
    kicker: 'ON STAGE',
    title: 'Take your seat',
    gradient: 'from-[#211316] via-[#66323a] to-[#b56c50]',
    scene: 'theatre',
  },
  conference: {
    label: 'Conference',
    kicker: 'IDEAS LIVE HERE',
    title: 'Meet what is next',
    gradient: 'from-[#1d1b11] via-[#5c4d26] to-[#b18a3d]',
    scene: 'conference',
  },
  other: {
    label: 'Event',
    kicker: 'MAKE A DAY OF IT',
    title: 'Something to remember',
    gradient: 'from-[#171c17] via-[#3d5140] to-[#8f9851]',
    scene: 'other',
  },
} as const;

export default function EventArtwork({ category, title, className = '', showDetails = true }: EventArtworkProps) {
  const key = category.toLowerCase() as keyof typeof artwork;
  const art = artwork[key] ?? artwork.other;

  return (
    <div
      role="img"
      aria-label={`${art.label} artwork${title ? ` for ${title}` : ''}`}
      aria-hidden={!showDetails}
      className={`event-artwork relative isolate overflow-hidden bg-gradient-to-br ${art.gradient} text-white ${className}`}
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
        <div className="absolute -right-14 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -right-2 -top-12 h-40 w-40 rounded-full border border-white/10" />
        <div className="absolute bottom-8 left-8 h-40 w-40 rounded-full bg-white/[0.04] blur-2xl" />
        <svg viewBox="0 0 640 280" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {art.scene === 'concert' ? (
            <g>
              <circle cx="482" cy="82" r="78" fill="#f5c46e" opacity=".16" />
              <path d="M188 206 291 42l99 164" fill="#f2c36d" opacity=".17" />
              <path d="M370 207 469 33l95 174" fill="#ffd88a" opacity=".12" />
              <path d="M0 228 138 172l112 108H0Zm640 0-122-55-104 107h226Z" fill="#10140f" opacity=".68" />
              <path d="M166 201h308v79H166z" fill="#151611" opacity=".84" />
              <path d="M166 201h308" stroke="#f4d18c" strokeWidth="2" opacity=".55" />
              <path d="M239 201v-33m81 33v-53m81 53v-42" stroke="#f5d07d" strokeWidth="3" opacity=".7" />
              <circle cx="252" cy="166" r="5" fill="#f8dfa7" />
              <circle cx="334" cy="141" r="6" fill="#f8dfa7" />
              <circle cx="415" cy="156" r="5" fill="#f8dfa7" />
              <path d="M66 280v-24m24 24v-34m30 34v-25m392 25v-29m28 29v-38m31 38v-24" stroke="#d7a84c" strokeWidth="5" strokeLinecap="round" opacity=".7" />
            </g>
          ) : null}
          {art.scene === 'sports' ? (
            <g>
              <path d="M35 236c89-87 184-131 294-131s199 44 276 131" fill="none" stroke="#d5c87b" strokeWidth="2" opacity=".42" />
              <path d="M86 253c75-63 156-94 243-94s168 31 228 94" fill="none" stroke="#d5c87b" strokeWidth="2" opacity=".3" />
              <path d="M319 102v178M185 128l39 152m231-152-39 152" stroke="#d5c87b" strokeWidth="2" opacity=".28" />
              <circle cx="464" cy="91" r="57" fill="#f4edce" opacity=".94" />
              <path d="m464 57 20 15-8 24h-25l-8-24 21-15Zm-21 39-22 8 4 25 24 9 23-19-4-23m23 0 22 8-4 25-24 9m-64-17-19 15m83-15 19 15m-62-73 1-19m21 19 12-15" fill="#627344" stroke="#465835" strokeWidth="3" strokeLinejoin="round" />
              <path d="M0 267h640" stroke="#d5c87b" strokeWidth="2" opacity=".45" />
            </g>
          ) : null}
          {art.scene === 'theatre' ? (
            <g>
              <path d="M135 44h370v236H135z" fill="#e5b967" opacity=".13" />
              <path d="M192 236V130c0-57 46-103 103-103h50c57 0 103 46 103 103v106" fill="none" stroke="#f2d48f" strokeWidth="5" opacity=".55" />
              <path d="M135 44c26 12 38 39 38 77v159H74V93c25-5 43-21 61-49Zm370 0c-26 12-38 39-38 77v159h99V93c-25-5-43-21-61-49Z" fill="#7e3539" opacity=".83" />
              <path d="M135 44c7 48 26 79 57 101m313-101c-7 48-26 79-57 101" fill="none" stroke="#e7ad66" strokeWidth="3" opacity=".6" />
              <path d="M241 236c4-48 30-73 79-73s75 25 79 73" fill="#e4b760" opacity=".66" />
              <path d="M213 237h214" stroke="#f3d795" strokeWidth="4" opacity=".8" />
              <circle cx="319" cy="83" r="12" fill="#f8e2a5" opacity=".75" />
            </g>
          ) : null}
          {art.scene === 'conference' ? (
            <g>
              <circle cx="476" cy="81" r="64" fill="#efd07a" opacity=".38" />
              <path d="M96 221 239 95l137 126v59H96zm230-35L445 78l111 108v73H326z" fill="#171a13" opacity=".56" />
              <path d="M165 178h90v102h-90zm212-28h82v130h-82z" fill="#d4b96c" opacity=".4" />
              <path d="M183 194h54m-54 21h54m-54 21h54m-54 21h54m157-94h44m-44 22h44m-44 22h44m-44 22h44m-44 22h44" stroke="#f4dda0" strokeWidth="3" opacity=".55" />
              <path d="M0 280h640" stroke="#f1d788" strokeWidth="2" opacity=".5" />
              <path d="m76 73 18-34 18 34-18 34zM548 43l12-22 12 22-12 22z" fill="#f6dea1" opacity=".75" />
            </g>
          ) : null}
          {art.scene === 'other' ? (
            <g>
              <circle cx="442" cy="109" r="92" fill="#e7cb78" opacity=".22" />
              <circle cx="442" cy="109" r="62" fill="none" stroke="#f2dda0" strokeWidth="2" opacity=".55" />
              <path d="m104 226 70-120 70 120-70 40zm185 23 65-147 65 147-65 31z" fill="#d8c477" opacity=".37" />
              <path d="M0 262c67-42 131-42 193 0s127 42 193 0 130-42 254 0v18H0z" fill="#111710" opacity=".62" />
              <path d="M65 70h40m-20-20v40m407 18h56m-28-28v56" stroke="#f3dfa1" strokeWidth="3" strokeLinecap="round" opacity=".7" />
            </g>
          ) : null}
        </svg>
      </div>

      {showDetails ? (
        <>
          <div className="absolute left-5 top-5">
            <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-white/90 backdrop-blur">
              {art.kicker}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
            <div className="min-w-0">
              <p className="eyebrow text-white/60">TICKETBOX PRESENTS</p>
              <p className="mt-1 truncate font-display text-xl leading-tight tracking-tight sm:text-2xl">
                {title || art.title}
              </p>
            </div>
            <span className="hidden shrink-0 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] tracking-wider text-white/75 sm:inline-flex">
              LIVE / LOCAL
            </span>
          </div>
        </>
      ) : null}
    </div>
  );
}
