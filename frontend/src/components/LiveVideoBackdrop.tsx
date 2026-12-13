interface LiveVideoBackdropProps {
  className?: string;
}

export default function LiveVideoBackdrop({ className = '' }: LiveVideoBackdropProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <video
        className="motion-video absolute inset-0 h-full w-full object-cover opacity-70"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/videos/live-music-quito-poster.jpg"
      >
        <source src="/videos/live-music-quito.webm" type={'video/webm; codecs="vp8, vorbis"'} />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-ink-950/50 to-ink-950/85" />
    </div>
  );
}
