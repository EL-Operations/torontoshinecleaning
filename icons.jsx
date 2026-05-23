// icons.jsx — lucide-style stroke icons + service icons matching the brief

const I = ({ children, size = 22, strokeWidth = 1.7, ...rest }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...rest}
  >
    {children}
  </svg>
);

// ── Service icons ──────────────────────────────────────────────
const IconBroom = (p) => (
  <I {...p}>
    <path d="M14 4l-2.5 2.5" />
    <path d="M19 9l-2.5 2.5" />
    <path d="M14 4l5 5" />
    <path d="M11.5 6.5l6 6" />
    <path d="M17.5 12.5L9 21l-6-3 3-6 8.5-8.5" />
    <path d="M6 18l3-6" />
    <path d="M3 18l3-6" />
  </I>
);
const IconSparkles = (p) => (
  <I {...p}>
    <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" />
    <path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" />
    <path d="M5 16l.7 1.9L7.5 18.5l-1.8.6L5 21l-.7-1.9L2.5 18.5l1.8-.6L5 16z" />
  </I>
);
const IconDoorEnter = (p) => (
  <I {...p}>
    <path d="M14 21h4a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-4" />
    <path d="M10 17l-4-5 4-5" />
    <path d="M6 12h11" />
  </I>
);
const IconHome = (p) => (
  <I {...p}>
    <path d="M3 11l9-7 9 7" />
    <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" />
    <path d="M10 21v-7h4v7" />
  </I>
);
const IconBuilding = (p) => (
  <I {...p}>
    <rect x="4" y="3" width="16" height="18" rx="1.5" />
    <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
    <path d="M10 21v-3h4v3" />
  </I>
);
const IconHammer = (p) => (
  <I {...p}>
    <path d="M14 4l6 6-2 2-6-6 2-2z" />
    <path d="M13 9L4 18a2 2 0 1 0 2.8 2.8L16 12" />
  </I>
);

// ── UI icons ──────────────────────────────────────────────────
const IconArrowRight = (p) => (<I {...p}><path d="M5 12h14M13 5l7 7-7 7" /></I>);
const IconArrowLeft = (p) => (<I {...p}><path d="M19 12H5M11 5l-7 7 7 7" /></I>);
const IconCheck = (p) => (<I {...p}><path d="M5 12.5L10 17.5 20 7.5" /></I>);
const IconStar = (p) => (
  <I {...p} fill="currentColor" stroke="none">
    <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7L12 17.8 5.7 21.2l1.7-7L2 9.5l7.1-.6L12 2z" />
  </I>
);
const IconPhone = (p) => (<I {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.07 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></I>);
const IconMail = (p) => (<I {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 7 10-7"/></I>);
const IconMapPin = (p) => (<I {...p}><path d="M20 10c0 7-8 13-8 13s-8-6-8-13a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></I>);
const IconClock = (p) => (<I {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></I>);
const IconShield = (p) => (<I {...p}><path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></I>);
const IconBadge = (p) => (<I {...p}><path d="M12 2l2.4 2.5 3.4-.5.6 3.4L21 9l-1.5 3.1 1.5 3.1-2.6 1.6-.6 3.4-3.4-.5L12 22l-2.4-2.5-3.4.5-.6-3.4L3 15.2l1.5-3.1L3 9l2.6-1.6.6-3.4 3.4.5L12 2z"/><path d="M9 12l2 2 4-4"/></I>);
const IconHeart = (p) => (<I {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></I>);
const IconCalendar = (p) => (<I {...p}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></I>);
const IconUser = (p) => (<I {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></I>);
const IconLock = (p) => (<I {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></I>);
const IconCard = (p) => (<I {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></I>);
const IconSend = (p) => (<I {...p}><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></I>);
const IconLogo = (p) => (<I {...p}><path d="M3 12h18M3 6h18M3 18h18"/></I>);

// ── Brand-y inline glyphs for compositions ──────────────────────
const IconBubble = ({ size = 24, ...p }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <circle cx="9" cy="9" r="6" opacity="0.85"/>
    <circle cx="17" cy="16" r="4" opacity="0.6"/>
    <circle cx="6" cy="18" r="2.5" opacity="0.5"/>
  </svg>
);

Object.assign(window, {
  IconBroom, IconSparkles, IconDoorEnter, IconHome, IconBuilding, IconHammer,
  IconArrowRight, IconArrowLeft, IconCheck, IconStar, IconPhone, IconMail,
  IconMapPin, IconClock, IconShield, IconBadge, IconHeart, IconCalendar,
  IconUser, IconLock, IconCard, IconSend, IconLogo, IconBubble,
});
