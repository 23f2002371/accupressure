import React from 'react';

/*
  Small, plain line icons drawn for this site.
  Usage: <Icon name="phone" size={18} />
*/
const PATHS = {
  arrowRight: <path d="M5 12h13M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H6M11 6l-6 6 6 6" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  phone: (
    <path d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
      <path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
    </>
  ),
  upload: (
    <>
      <path d="M12 15V4.5M7.5 9L12 4.5 16.5 9" />
      <path d="M4.5 14.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4 4" />
    </>
  ),
  qr: (
    <>
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <path d="M14 14h2.5v2.5M20 14v.01M14 20h.01M17 20h3v-3" />
    </>
  ),
  bank: (
    <>
      <path d="M3.5 9.5L12 4.5l8.5 5" />
      <path d="M5.5 10v7M10 10v7M14 10v7M18.5 10v7M3.5 19.5h17" />
    </>
  ),
  external: (
    <>
      <path d="M13.5 4.5h6v6M19.5 4.5L11 13" />
      <path d="M18 14v4a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 18V8a1.5 1.5 0 0 1 1.5-1.5h4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 19.5c1.2-3.2 3.8-5 7-5s5.8 1.8 7 5" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4.5 19.5l1.2-3.8A7.8 7.8 0 1 1 8.4 18.4z" />
      <path d="M9.3 8.6c.3 2.6 2.1 4.6 4.8 5.6l1.1-1.2 1.6.8-.3 1.4c-3.8.4-7.6-3.3-7.4-7.2l1.4-.2.7 1.6z" />
    </>
  ),
  /* concentric circles: a pressure point */
  point: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  shieldCheck: (
    <>
      <path d="M12 3.5l7 3v5.2c0 4.3-2.8 7.3-7 8.8-4.2-1.5-7-4.5-7-8.8V6.5l7-3z" />
      <path d="M8.5 12l2.2 2.2 4.8-5" />
    </>
  ),
  hand: (
    <>
      <path d="M8 13V5.8a1.3 1.3 0 0 1 2.6 0V11M10.6 10.5V4.3a1.3 1.3 0 0 1 2.6 0v6.2M13.2 10.5V5.3a1.3 1.3 0 0 1 2.6 0V12" />
      <path d="M15.8 9.3a1.3 1.3 0 0 1 2.6 0v4.4a6.3 6.3 0 0 1-6.3 6.3h-.6a5.5 5.5 0 0 1-4.3-2.1L4.6 14.6a1.3 1.3 0 0 1 2-1.7L8 14.3" />
    </>
  ),
  certificate: (
    <>
      <rect x="3.5" y="4.5" width="17" height="12" rx="1.5" />
      <path d="M7 8.5h10M7 11.5h6" />
      <circle cx="16" cy="16.5" r="2.5" />
      <path d="M14.8 18.7l-.8 2.8 2-1 2 1-.8-2.8" />
    </>
  ),
  building: (
    <>
      <path d="M4.5 20V6.5L12 3.5l7.5 3V20" />
      <path d="M3 20h18M9 20v-4h6v4M8 9h2M14 9h2M8 12.5h2M14 12.5h2" />
    </>
  ),
};

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.7, title }) {
  const content = PATHS[name];
  if (!content) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title ? <title>{title}</title> : null}
      {content}
    </svg>
  );
}
