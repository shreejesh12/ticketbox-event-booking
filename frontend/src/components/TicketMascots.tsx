interface TicketMascotsProps {
  className?: string;
}

export default function TicketMascots({ className = '' }: TicketMascotsProps) {
  return (
    <svg
      viewBox="0 0 540 250"
      role="img"
      aria-label="Three original little characters excitedly watching a glowing event ticket"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="ticket-mascot-float">
        <path d="M56 185c0-34 25-57 61-57s61 23 61 57v15H56v-15Z" fill="#72884E" />
        <path d="m79 137-8-27 31 16m30 11 22-26 3 39" fill="#879C5B" />
        <ellipse cx="92" cy="155" rx="7" ry="9" fill="#F8E8C4" />
        <ellipse cx="121" cy="155" rx="7" ry="9" fill="#F8E8C4" />
        <circle cx="95" cy="157" r="3.5" fill="#33271E" />
        <circle cx="124" cy="157" r="3.5" fill="#33271E" />
        <path d="M101 174c4 5 10 5 14 0" stroke="#382A1E" strokeWidth="3" strokeLinecap="round" />
        <circle cx="80" cy="171" r="5" fill="#CB8162" opacity=".8" />
        <circle cx="133" cy="171" r="5" fill="#CB8162" opacity=".8" />
      </g>

      <g className="ticket-mascot-float">
        <path d="m235 75 4-28 22 17m25 11 20-23 5 33" fill="#D49755" />
        <path d="M223 83c0-21 17-38 38-38s38 17 38 38v9h-76v-9Z" fill="#E9B86C" />
        <ellipse cx="245" cy="75" rx="5.5" ry="7" fill="#FFF2D5" />
        <ellipse cx="270" cy="75" rx="5.5" ry="7" fill="#FFF2D5" />
        <circle cx="246" cy="78" r="2.8" fill="#33271E" />
        <circle cx="269" cy="78" r="2.8" fill="#33271E" />
        <path d="M250 88c4 4 9 4 13 0" stroke="#5B3D25" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      <g className="ticket-mascot-float">
        <path d="M367 185c0-34 25-57 61-57s61 23 61 57v15H367v-15Z" fill="#A85F49" />
        <path d="m390 136-13-24 34 14m30 10 24-19-2 31" fill="#C77B5E" />
        <ellipse cx="403" cy="155" rx="7" ry="9" fill="#F8E8C4" />
        <ellipse cx="432" cy="155" rx="7" ry="9" fill="#F8E8C4" />
        <circle cx="400" cy="157" r="3.5" fill="#33271E" />
        <circle cx="429" cy="157" r="3.5" fill="#33271E" />
        <path d="M411 174c4 5 10 5 14 0" stroke="#382A1E" strokeWidth="3" strokeLinecap="round" />
        <circle cx="391" cy="171" r="5" fill="#E9B86C" opacity=".85" />
        <circle cx="444" cy="171" r="5" fill="#E9B86C" opacity=".85" />
      </g>

      <g className="ticket-mascot-float">
        <path
          d="M189 115h162a12 12 0 0 1 12 12v15c-10 0-17 8-17 18s7 18 17 18v15a12 12 0 0 1-12 12H189a12 12 0 0 1-12-12v-15c10 0 17-8 17-18s-7-18-17-18v-15a12 12 0 0 1 12-12Z"
          fill="#F4E7C8"
        />
        <path d="M235 127v66" stroke="#BDAE8C" strokeWidth="2" strokeDasharray="4 5" />
        <path d="M256 145h78" stroke="#A8B77D" strokeWidth="5" strokeLinecap="round" />
        <path d="M256 158h60" stroke="#D1C5A9" strokeWidth="4" strokeLinecap="round" />
        <path d="M256 172h45" stroke="#D1C5A9" strokeWidth="4" strokeLinecap="round" />
        <path d="M257 183h26" stroke="#C77B5E" strokeWidth="5" strokeLinecap="round" />
        <circle cx="218" cy="157" r="10" fill="#A8B77D" />
        <path d="M213 157h10m-5-5v10" stroke="#F4E7C8" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
