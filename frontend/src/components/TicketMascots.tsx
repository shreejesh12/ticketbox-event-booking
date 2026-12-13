interface TicketMascotsProps {
  className?: string;
}

export default function TicketMascots({ className = '' }: TicketMascotsProps) {
  return (
    <svg
      viewBox="0 0 540 250"
      role="img"
      aria-label="Three original little characters excitedly watching a glowing event ticket"
<<<<<<< HEAD
      className={`ticket-mascot-art ${className}`}
=======
      className={className}
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="ticket-mascot-float">
<<<<<<< HEAD
        <path d="M56 185c0-34 25-57 61-57s61 23 61 57v15H56v-15Z" fill="#262626" />
        <path d="m79 137-8-27 31 16m30 11 22-26 3 39" fill="#4a4a4a" />
        <ellipse cx="92" cy="155" rx="7" ry="9" fill="#e8e4df" />
        <ellipse cx="121" cy="155" rx="7" ry="9" fill="#e8e4df" />
        <circle cx="95" cy="157" r="3.5" fill="#111111" />
        <circle cx="124" cy="157" r="3.5" fill="#111111" />
        <path d="M101 174c4 5 10 5 14 0" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        <circle cx="80" cy="171" r="5" fill="#262626" opacity=".8" />
        <circle cx="133" cy="171" r="5" fill="#262626" opacity=".8" />
      </g>

      <g className="ticket-mascot-float">
        <path d="m235 75 4-28 22 17m25 11 20-23 5 33" fill="#4a4a4a" />
        <path d="M223 83c0-21 17-38 38-38s38 17 38 38v9h-76v-9Z" fill="#262626" />
        <ellipse cx="245" cy="75" rx="5.5" ry="7" fill="#e8e4df" />
        <ellipse cx="270" cy="75" rx="5.5" ry="7" fill="#e8e4df" />
        <circle cx="246" cy="78" r="2.8" fill="#111111" />
        <circle cx="269" cy="78" r="2.8" fill="#111111" />
        <path d="M250 88c4 4 9 4 13 0" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      <g className="ticket-mascot-float">
        <path d="M367 185c0-34 25-57 61-57s61 23 61 57v15H367v-15Z" fill="#262626" />
        <path d="m390 136-13-24 34 14m30 10 24-19-2 31" fill="#4a4a4a" />
        <ellipse cx="403" cy="155" rx="7" ry="9" fill="#e8e4df" />
        <ellipse cx="432" cy="155" rx="7" ry="9" fill="#e8e4df" />
        <circle cx="400" cy="157" r="3.5" fill="#111111" />
        <circle cx="429" cy="157" r="3.5" fill="#111111" />
        <path d="M411 174c4 5 10 5 14 0" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        <circle cx="391" cy="171" r="5" fill="#d2ccc5" opacity=".85" />
        <circle cx="444" cy="171" r="5" fill="#d2ccc5" opacity=".85" />
=======
        <path d="M56 185c0-34 25-57 61-57s61 23 61 57v15H56v-15Z" fill="#395B6B" />
        <path d="m79 137-8-27 31 16m30 11 22-26 3 39" fill="#567A88" />
        <ellipse cx="92" cy="155" rx="7" ry="9" fill="#E8EEF0" />
        <ellipse cx="121" cy="155" rx="7" ry="9" fill="#E8EEF0" />
        <circle cx="95" cy="157" r="3.5" fill="#14232B" />
        <circle cx="124" cy="157" r="3.5" fill="#14232B" />
        <path d="M101 174c4 5 10 5 14 0" stroke="#14232B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="80" cy="171" r="5" fill="#9CBCC6" opacity=".8" />
        <circle cx="133" cy="171" r="5" fill="#9CBCC6" opacity=".8" />
      </g>

      <g className="ticket-mascot-float">
        <path d="m235 75 4-28 22 17m25 11 20-23 5 33" fill="#73929D" />
        <path d="M223 83c0-21 17-38 38-38s38 17 38 38v9h-76v-9Z" fill="#A4BAC2" />
        <ellipse cx="245" cy="75" rx="5.5" ry="7" fill="#F5F7F7" />
        <ellipse cx="270" cy="75" rx="5.5" ry="7" fill="#F5F7F7" />
        <circle cx="246" cy="78" r="2.8" fill="#14232B" />
        <circle cx="269" cy="78" r="2.8" fill="#14232B" />
        <path d="M250 88c4 4 9 4 13 0" stroke="#263F4E" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      <g className="ticket-mascot-float">
        <path d="M367 185c0-34 25-57 61-57s61 23 61 57v15H367v-15Z" fill="#2F4858" />
        <path d="m390 136-13-24 34 14m30 10 24-19-2 31" fill="#5D7B88" />
        <ellipse cx="403" cy="155" rx="7" ry="9" fill="#E8EEF0" />
        <ellipse cx="432" cy="155" rx="7" ry="9" fill="#E8EEF0" />
        <circle cx="400" cy="157" r="3.5" fill="#14232B" />
        <circle cx="429" cy="157" r="3.5" fill="#14232B" />
        <path d="M411 174c4 5 10 5 14 0" stroke="#14232B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="391" cy="171" r="5" fill="#9CBCC6" opacity=".85" />
        <circle cx="444" cy="171" r="5" fill="#9CBCC6" opacity=".85" />
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      </g>

      <g className="ticket-mascot-float">
        <path
          d="M189 115h162a12 12 0 0 1 12 12v15c-10 0-17 8-17 18s7 18 17 18v15a12 12 0 0 1-12 12H189a12 12 0 0 1-12-12v-15c10 0 17-8 17-18s-7-18-17-18v-15a12 12 0 0 1 12-12Z"
<<<<<<< HEAD
          fill="#e8e4df"
        />
        <path d="M235 127v66" stroke="#262626" strokeWidth="2" strokeDasharray="4 5" />
        <path d="M256 145h78" stroke="#262626" strokeWidth="5" strokeLinecap="round" />
        <path d="M256 158h60" stroke="#777777" strokeWidth="4" strokeLinecap="round" />
        <path d="M256 172h45" stroke="#777777" strokeWidth="4" strokeLinecap="round" />
        <path d="M257 183h26" stroke="#4a4a4a" strokeWidth="5" strokeLinecap="round" />
        <circle cx="218" cy="157" r="10" fill="#262626" />
        <path d="M213 157h10m-5-5v10" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
=======
          fill="#E8EEF0"
        />
        <path d="M235 127v66" stroke="#A4BAC2" strokeWidth="2" strokeDasharray="4 5" />
        <path d="M256 145h78" stroke="#2F4858" strokeWidth="5" strokeLinecap="round" />
        <path d="M256 158h60" stroke="#B7C7CC" strokeWidth="4" strokeLinecap="round" />
        <path d="M256 172h45" stroke="#B7C7CC" strokeWidth="4" strokeLinecap="round" />
        <path d="M257 183h26" stroke="#5D7B88" strokeWidth="5" strokeLinecap="round" />
        <circle cx="218" cy="157" r="10" fill="#2F4858" />
        <path d="M213 157h10m-5-5v10" stroke="#E8EEF0" strokeWidth="2" strokeLinecap="round" />
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      </g>
    </svg>
  );
}
