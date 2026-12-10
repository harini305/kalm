// Simple line icons drawn to match the sand line-art on Kalm's pass cards.
const paths = {
  glass: <><path d="M7 3h10l-1.2 7.2A3.9 3.9 0 0 1 12 13.5a3.9 3.9 0 0 1-3.8-3.3z" /><path d="M12 13.5V20M8.5 20.5h7" /></>,
  cup: <><path d="M4 9h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" /><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-.8 1 .8 2 0 3M12 3.5c-.8 1 .8 2 0 3" /></>,
  boat: <><path d="M3 15h18l-2.5 4h-13z" /><path d="M12 4v11M12 5l6 8h-6M2.5 21.5c1.5 0 1.5-.8 3-.8s1.5.8 3 .8 1.5-.8 3-.8 1.5.8 3 .8 1.5-.8 3-.8 1.5.8 3 .8" /></>,
  wifi: <><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.3a9.5 9.5 0 0 1 13 0M8.6 15.6a5 5 0 0 1 6.8 0" /><circle cx="12" cy="19" r="1" /></>,
  chat: <><path d="M4 5h16v10H10l-4.5 4v-4H4z" /><path d="M8 9.5h8M8 12h5" /></>,
  steam: <><path d="M4 12h16l-1.6 8H5.6z" /><path d="M8 3.5c-1 1.2 1 2.4 0 3.6M12 3.5c-1 1.2 1 2.4 0 3.6M16 3.5c-1 1.2 1 2.4 0 3.6" /></>,
  close: <path d="M5 5l14 14M19 5L5 19" />,
};

export default function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function Social({ name }) {
  const p = {
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" /></>,
    facebook: <path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z" />,
    youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path fill="currentColor" d="M10 9.2v5.6l4.8-2.8z" /></>,
    whatsapp: <path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 5 5 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2l-.5-.3z" />,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{p[name]}</svg>;
}
