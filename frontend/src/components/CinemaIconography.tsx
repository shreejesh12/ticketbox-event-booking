export default function CinemaIconography({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 270"
      role="img"
      aria-label="Film camera, cinema reel and strip of film"
      className={`cinema-iconography ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="cinema-filmstrip" transform="rotate(-7 260 220)">
        <rect x="77" y="190" width="366" height="67" rx="9" fill="#29251f" stroke="#e8dcc8" strokeWidth="3" />
        {[96, 157, 218, 279, 340, 401].map((x) => <rect key={x} x={x} y="204" width="43" height="39" rx="3" fill="#5b5144" stroke="#cbb99e" strokeWidth="1.5" />)}
        {[91, 151, 211, 271, 331, 391].map((x) => <g key={x} fill="#f1e6d4"><rect x={x} y="195" width="27" height="5" rx="2" /><rect x={x} y="247" width="27" height="5" rx="2" /></g>)}
      </g>

      <g className="cinema-reel" transform="translate(371 41)">
        <circle cx="48" cy="48" r="42" fill="#d8c8ae" stroke="#fff3df" strokeWidth="4" />
        <circle cx="48" cy="48" r="10" fill="#393127" stroke="#fff3df" strokeWidth="3" />
        <path d="M48 14c8 0 13 6 13 14 0 6-4 11-9 14-4 2-9 2-13 0-5-3-9-8-9-14 0-8 8-14 18-14ZM82 48c0 8-6 13-14 13-6 0-11-4-14-9-2-4-2-9 0-13 3-5 8-9 14-9 8 0 14 8 14 18ZM48 82c-8 0-13-6-13-14 0-6 4-11 9-14 4-2 9-2 13 0 5 3 9 8 9 14 0 8-8 14-18 14ZM14 48c0-8 6-13 14-13 6 0 11 4 14 9 2 4 2 9 0 13-3 5-8 9-14 9-8 0-14-8-14-18Z" fill="#776956" stroke="#fff3df" strokeWidth="2" />
      </g>

      <g className="cinema-camera" transform="translate(91 57)">
        <path d="m44 42 18-24h72l18 24" fill="#81725f" stroke="#f3e5cf" strokeWidth="4" strokeLinejoin="round" />
        <path d="m70 18 13-15h42l13 15" fill="#d8c8ae" stroke="#fff3df" strokeWidth="4" strokeLinejoin="round" />
        <rect x="23" y="42" width="173" height="90" rx="16" fill="#d8c8ae" stroke="#fff3df" strokeWidth="4" />
        <path d="M23 66h173" stroke="#8c7960" strokeWidth="4" />
        <circle cx="126" cy="87" r="30" fill="#393127" stroke="#fff3df" strokeWidth="5" />
        <circle cx="126" cy="87" r="17" fill="#9b876c" stroke="#e9dac2" strokeWidth="4" />
        <circle cx="126" cy="87" r="7" fill="#211e19" />
        <path d="m45 132-12 28h38l9-28m84 0 8 28h31l-10-28" fill="#776956" stroke="#f3e5cf" strokeWidth="4" strokeLinejoin="round" />
        <path d="M41 160h139" stroke="#e8dcc8" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
