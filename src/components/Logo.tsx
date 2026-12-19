import { Link } from 'react-router-dom';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Uchar Choyxona">
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="16" fill="#174D38" />
        <path
          d="M32 12c6 8 12 13 12 22a12 12 0 0 1-24 0c0-5 3-8 5-11 1 3 3 5 5 5 0-6-1-10 2-16z"
          fill="#F29A38"
        />
        <path d="M20 50h24" stroke="#FFF8EE" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className={`font-display text-xl font-bold leading-none ${light ? 'text-[#FFF8EE]' : 'text-ink'}`}>
        Uchar <span className="text-accent">Choyxona</span>
      </span>
    </Link>
  );
}
