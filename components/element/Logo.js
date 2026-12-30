import Link from "next/link";
import { useId } from "react";

import { APP_NAME } from "../../utils/site";

// The mascot winks, and its closed eye is a check mark.
// Same drawing as public/logo.svg.
export function LogoMark({ className = "" }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}tile`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6B48CF" />
          <stop offset="1" stopColor="#A8439C" />
        </linearGradient>
        <linearGradient id={`${id}head`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".55" stopColor="#EDE6FF" />
          <stop offset="1" stopColor="#F9CFE0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#${id}tile)`} />
      <path
        d="M32 15.5C34.8 15.5 37.3 15.9 39.5 16.8C42.2 12.2 46.4 8.5 49.8 9.2C53 10 53.1 17.7 50.7 24C53.1 28 54.3 32.9 54.3 37.8C54.3 48.8 45.8 53.6 32 53.6S9.7 48.8 9.7 37.8C9.7 32.9 10.9 28 13.3 24C10.9 17.7 11 10 14.2 9.2C17.6 8.5 21.8 12.2 24.5 16.8C26.7 15.9 29.2 15.5 32 15.5Z"
        fill={`url(#${id}head)`}
      />
      <circle cx="21" cy="33.5" r="4.6" fill="#221F47" />
      <path
        d="M34.5 34L39.5 39L48 28.5"
        fill="none"
        stroke="#8E3AB8"
        strokeWidth="5.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.5 44.5Q30 47.8 33.5 44.5"
        fill="none"
        stroke="#221F47"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5">
      <LogoMark className="h-10 w-10 drop-shadow-sm" />
      <span className="font-display text-[1.75rem] leading-none">
        {APP_NAME}
      </span>
    </Link>
  );
}

export default Logo;
