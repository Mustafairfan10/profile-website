const PATHS = {
  /* The five businesses, drawn as one thin-line family (brand moodboard). */
  book: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M12 6.5C9.8 5 6.9 4.6 3.5 5v13.5c3.4-.4 6.3 0 8.5 1.5 2.2-1.5 5.1-1.9 8.5-1.5V5c-3.4-.4-6.3 0-8.5 1.5z" />
      <path d="M12 6.5V20M15 8.6c1.3-.4 2.7-.5 4-.4" />
    </g>
  ),
  building: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M3 20.5h18M5 20.5V9l6-3v14.5M11 20.5V3.5l8 3v14" />
      <path d="M7.5 11v1M7.5 14.5v1M14 8.5v1M16.5 9.5v1M14 12.5v1M16.5 13v1M14 16.5v1M16.5 16.5v1" />
    </g>
  ),
  setsquare: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M4 20V4l16 16z" />
      <path d="M7.5 16.5v-5l5 5zM4 8h2M4 12h1.5M4 16h2" />
    </g>
  ),
  gift: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M4 9.5h16v3H4zM5.5 12.5h13v8h-13zM12 9.5v11" />
      <path d="M12 9.5C10.5 6 7.5 5.5 7.5 7.3c0 1.4 2.4 2.2 4.5 2.2zM12 9.5c1.5-3.5 4.5-4 4.5-2.2 0 1.4-2.4 2.2-4.5 2.2z" />
    </g>
  ),
  calendar: (
    <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M4 6h16v14.5H4zM4 10h16M8 3.5V7M16 3.5V7" />
      <path d="m12 12.3.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" />
    </g>
  ),
  arrow: <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />,
  arrowUpRight: <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />,
  chevron: <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" />,
  pause: <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />,
  menu: <path d="M3 7h18M3 12h18M9 17h12" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  close: <path d="M5 5l14 14M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" />,
  phone: (
    <path
      d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3c0 1-.8 1.8-1.8 1.7A16.5 16.5 0 0 1 4.9 5.3c0-1 .7-1.8 1.7-1.8z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),
  mail: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="5" width="18" height="14" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </g>
  ),
  pin: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.8" r="2.3" />
    </g>
  ),
  clock: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </g>
  ),
  upload: <path d="M12 16V4M7 9l5-5 5 5M4 15v5h16v-5" fill="none" stroke="currentColor" strokeWidth="1.5" />,
  search: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </g>
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.93 9.93 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.2 8.2 0 1 1 6.95 3.85zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.96-.15.17-.29.19-.54.06a6.73 6.73 0 0 1-3.36-2.93c-.25-.44.25-.41.72-1.36.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.8 4.8 0 0 0 1 2.56 11 11 0 0 0 4.2 3.7c1.56.68 2.18.73 2.96.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.15-1.18-.06-.1-.22-.16-.47-.28z"
    />
  ),
  facebook: <path fill="currentColor" d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.25-1.5 1.5-1.5h1.6V4.3a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" />,
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.9" cy="7.1" r=".6" fill="currentColor" />
    </g>
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M6.9 8.8H4V20h2.9zM5.4 4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM20 13.6c0-3-1.6-5-4.2-5a3.7 3.7 0 0 0-3.2 1.7V8.8H9.8V20h2.9v-5.7c0-1.5.6-2.8 2.2-2.8 1.5 0 2.2 1.1 2.2 2.8V20H20z"
    />
  ),
  youtube: (
    <g>
      <path fill="currentColor" d="M21.4 7.4a2.6 2.6 0 0 0-1.8-1.8C18 5.2 12 5.2 12 5.2s-6 0-7.6.4a2.6 2.6 0 0 0-1.8 1.8A27 27 0 0 0 2.2 12a27 27 0 0 0 .4 4.6 2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.6.4 7.6.4s6 0 7.6-.4a2.6 2.6 0 0 0 1.8-1.8 27 27 0 0 0 .4-4.6 27 27 0 0 0-.4-4.6z" />
      <path fill="#14243A" d="m10 15 5-3-5-3z" />
    </g>
  ),
}

export default function Icon({ name, size = 18, className = '' }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  )
}
