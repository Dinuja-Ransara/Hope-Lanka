// Hand-drawn icon set for Hope Lanka. Every icon pairs a stroke with one small gold accent.
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
const G = '#D9A21F';
const wrap = (children, size = 24, vb = 24) => (
  <svg width={size} height={size} viewBox={`0 0 ${vb} ${vb}`} aria-hidden="true" focusable="false" {...S}>{children}</svg>
);

export const Footprints = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <g transform="rotate(-12 16 28)">
      <path d="M16 12c4 0 6.5 5 6 11-.4 5-2.6 9-6 9s-5.600-4-6-9c-.5-6 2-11 6-11z" fill="#7C1D2E" />
      <ellipse cx="11" cy="37.500" rx="2.300" ry="2.800" fill="#7C1D2E" /><ellipse cx="16.500" cy="39" rx="2.300" ry="2.800" fill="#7C1D2E" />
    </g>
    <g transform="rotate(14 33 22)">
      <path d="M33 5c3.800 0 6 4.600 5.600 10-.4 4.600-2.400 8-5.600 8s-5.200-3.400-5.600-8C27 9.600 29.200 5 33 5z" fill={G} />
      <ellipse cx="29" cy="28" rx="2" ry="2.500" fill="#0F6E6A" /><ellipse cx="34" cy="29.500" rx="2" ry="2.500" fill="#0F6E6A" />
    </g>
  </svg>
);
export const Lotus = ({ size = 24 }) => wrap(<>
  <path d="M12 19c-3.500 0-6.500-2.300-7-6 2.400.3 4.500 1.500 5.500 3.200M12 19c3.500 0 6.500-2.300 7-6-2.400.3-4.500 1.500-5.500 3.200" />
  <path d="M12 19c-2-2-2.700-5-0-9.500 2.700 4.500 2 7.500 0 9.500z" /><circle cx="12" cy="4.500" r="1.100" fill={G} stroke="none" /></>, size);
export const Lantern = ({ size = 24 }) => wrap(<>
  <path d="M9 4h6M12 4V2.500M8 7.500c0-1 1.800-2 4-2s4 1 4 2v7c0 1-1.800 2-4 2s-4-1-4-2z" /><path d="M10 19.500h4M12 16.500v3" />
  <circle cx="12" cy="11" r="1.500" fill={G} stroke="none" /></>, size);
export const Pin = ({ size = 24 }) => wrap(<>
  <path d="M12 21s6-5.200 6-10a6 6 0 10-12 0c0 4.800 6 10 6 10z" /><circle cx="12" cy="11" r="2" fill={G} stroke="none" /></>, size);
export const Bell = ({ size = 24 }) => wrap(<>
  <path d="M6 16.500V11a6 6 0 1112 0v5.500l1.500 1.500h-15z" /><path d="M10 20.500a2.200 2.200 0 004 0" /><circle cx="18" cy="5" r="2" fill={G} stroke="none" /></>, size);
export const Pulse = ({ size = 24 }) => wrap(<>
  <path d="M12 20.500C6 16.500 3.500 13 3.500 9.500a4.300 4.300 0 018.500-1 4.300 4.300 0 018.500 1c0 3.500-2.500 7-8.500 11z" /><path d="M7 12h2.500l1.500-3 2 5 1.500-2H17" stroke={G} /></>, size);
export const Book = ({ size = 24 }) => wrap(<>
  <path d="M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13" /><path d="M16.500 2.500l.6 1.300 1.300.6-1.300.6-.6 1.300-.6-1.300-1.300-.6 1.300-.6z" fill={G} stroke="none" /></>, size);
export const Roof = ({ size = 24 }) => wrap(<>
  <path d="M3 12L12 4l9 8M6 10.500V20h12v-9.500" /><path d="M10 20v-5h4v5" /><circle cx="17.500" cy="5" r="1.200" fill={G} stroke="none" /></>, size);
export const Needle = ({ size = 24 }) => wrap(<>
  <path d="M19.500 3.500L6 17" /><ellipse cx="18.200" cy="5" rx="0.900" ry="1.800" transform="rotate(45 18.200 5)" /><path d="M6 17c-1.500 1.500-2.500 3.500-2 4 .5.500 2.500-.5 4-2" />
  <path d="M5 8c3-2 5 2 8 0s4 2 6 1" stroke={G} /></>, size);
export const Cane = ({ size = 24 }) => wrap(<>
  <path d="M8 21V8a4 4 0 118 0M8 14.500h3" /><circle cx="16" cy="8" r="1.200" fill={G} stroke="none" /></>, size);
export const Drop = ({ size = 24 }) => wrap(<>
  <path d="M12 3.500s6 6 6 10.500a6 6 0 01-12 0C6 9.500 12 3.500 12 3.500z" /><path d="M9.500 15a2.800 2.800 0 002.500 2.500" stroke={G} /></>, size);
export const HandHeart = ({ size = 24 }) => wrap(<>
  <path d="M3 15.500l3.500-1.500c1.500-.6 3-.2 4.500.8l3 .7c1 .3 1 1.700 0 2L11 18.500" /><path d="M6.500 14L3 20.500M11 18.500l5-2 4-3" />
  <path d="M15 11.500c-2.500-1.800-4-3-4-4.800a2.300 2.300 0 014-1.500 2.300 2.300 0 014 1.500c0 1.800-1.500 3-4 4.800z" fill={G} stroke="none" /></>, size);
export const Walk = ({ size = 24 }) => wrap(<>
  <circle cx="13" cy="4.500" r="1.800" /><path d="M10 21l2.500-6-2.500-3 2-4 3 2 2.500 1M12.500 15l3.500 1.500V21M10 8.500L7 11" /></>, size);
export const Users = ({ size = 24 }) => wrap(<>
  <circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.500 2.700-6 6-6s6 2.500 6 6" /><circle cx="17.500" cy="9" r="2.200" stroke={G} /><path d="M17 14c2.500 0 4.500 1.800 4.500 4.500" stroke={G} /></>, size);
export const Grid = ({ size = 24 }) => wrap(<><rect x="3.500" y="3.500" width="7" height="7" rx="2" /><rect x="13.500" y="3.500" width="7" height="7" rx="2" /><rect x="3.500" y="13.500" width="7" height="7" rx="2" /><circle cx="17" cy="17" r="3.500" stroke={G} /></>, size);
export const Folder = ({ size = 24 }) => wrap(<><path d="M3.500 7.500a2 2 0 012-2h4l2 2.500h7a2 2 0 012 2v8a2 2 0 01-2 2h-13a2 2 0 01-2-2z" /><path d="M8 14h8" stroke={G} /></>, size);
export const Handshake = ({ size = 24 }) => wrap(<><path d="M2.500 11l4-3.500 4 1 3-1 4 .5 4 3.500M2.500 11l5 6 2.500-1M20.500 11l-4.500 5.500-2.500-1" /><path d="M10 16l2 2.500c.8.800 2 .6 2.500-.3" stroke={G} /></>, size);
export const Shield = ({ size = 24 }) => wrap(<><path d="M12 3l7 3v5.500c0 4.500-3 8-7 9.500-4-1.500-7-5-7-9.500V6z" /><path d="M9 12l2.200 2.200L15.500 10" stroke={G} /></>, size);
export const Scroll = ({ size = 24 }) => wrap(<><path d="M7 4h11v13a3 3 0 01-3 3H6a3 3 0 003-3V6a2 2 0 00-2-2z" /><path d="M10 9h5M10 12.500h5" stroke={G} /></>, size);
export const Cog = ({ size = 24 }) => wrap(<><circle cx="12" cy="12" r="3" /><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800" stroke={G} /></>, size);
export const Out = ({ size = 24 }) => wrap(<><path d="M10 4H6.500a2 2 0 00-2 2v12a2 2 0 002 2H10M15 8l4 4-4 4M19 12H9.500" /></>, size);
export const Menu = ({ size = 24 }) => wrap(<><path d="M4 7h16M4 12h10" /><path d="M4 17h16" stroke={G} /></>, size);
export const Plus = ({ size = 24 }) => wrap(<path d="M12 5v14M5 12h14" />, size);
export const Download = ({ size = 24 }) => wrap(<><path d="M12 4v11M7.500 10.500L12 15l4.500-4.500M5 19.500h14" /></>, size);
export const ArrowUp = ({ size = 24 }) => wrap(<><path d="M12 19V6M6.500 11.500L12 6l5.500 5.500" /></>, size);
export const ArrowRight = ({ size = 24 }) => wrap(<><path d="M5 12h13M12.500 6.500L18 12l-5.500 5.500" /></>, size);
export const X = ({ size = 24 }) => wrap(<path d="M6 6l12 12M18 6L6 18" />, size);
export const Search = ({ size = 24 }) => wrap(<><circle cx="11" cy="11" r="6.500" /><path d="M16 16l4.500 4.500" stroke={G} /></>, size);
export const Check = ({ size = 24 }) => wrap(<path d="M5 12.500l4.500 4.500L19 7.500" />, size);
export const Phone = ({ size = 24 }) => wrap(<path d="M5 4h4l1.500 4.500-2.200 1.500a11 11 0 005.700 5.700l1.500-2.200L20 15v4a1 1 0 01-1 1A15 15 0 014 5a1 1 0 011-1z" />, size);

export const CATEGORY_ICON = { medical: Pulse, education: Book, shelter: Roof, livelihood: Needle, elderly: Cane, water: Drop };
