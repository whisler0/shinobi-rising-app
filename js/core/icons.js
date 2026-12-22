/**
 * core/icons.js
 * =====================================================================
 * Conjunto ligero de iconos geométricos SVG originales.
 * =====================================================================
 */

const ICONS = {
  gold: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#D4A338" stroke="#FFF0A8" stroke-width="1.6"/><circle cx="12" cy="12" r="5.5" stroke="#7A5610" stroke-width="1.5"/><rect x="10" y="10" width="4" height="4" fill="#FFF0A8" transform="rotate(45 12 12)"/></svg>`,
  gems: `<svg viewBox="0 0 24 24" fill="none"><polygon points="12,2 21,9 17,21 7,21 3,9" fill="#E85D04" stroke="#FFE484" stroke-width="1.6"/><polygon points="12,2 16,9 12,17 8,9" fill="#FF9E44" opacity="0.8"/></svg>`,
  scroll: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="4" width="14" height="16" rx="2" fill="#F6E9C9" stroke="#D4A338" stroke-width="1.8"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4.5" stroke="#E85D04" stroke-width="1.8" stroke-linecap="round"/><rect x="3" y="3" width="18" height="2.6" rx="1.2" fill="#8F6818"/><rect x="3" y="18.4" width="18" height="2.6" rx="1.2" fill="#8F6818"/></svg>`,
  stamina: `<svg viewBox="0 0 24 24" fill="none"><polygon points="13,2 4,13.5 11.2,13.5 10,22 20,10 12.6,10" fill="#F5C542" stroke="#FFF7C2" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.6M12 18.9v2.6M4.7 4.7l1.9 1.9M17.4 17.4l1.9 1.9M2.5 12h2.6M18.9 12h2.6M4.7 19.3l1.9-1.9M17.4 6.6l1.9-1.9" stroke-linecap="round"/></svg>`,
  'sound-on': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5.5a9.5 9.5 0 0 1 0 13"/></svg>`,
  'sound-off': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="m22 9-6 6M16 9l6 6"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="m12 13 1.2 2.3 2.5.4-1.8 1.8.4 2.5L12 18.8 9.7 20l.4-2.5-1.8-1.8 2.5-.4z" fill="currentColor" stroke="none"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.6 2c.5 3.4-1.2 5.4-2.8 7-1.6 1.6-2.8 3.2-2.8 5.6A5 5 0 0 0 12 20a5.2 5.2 0 0 0 5-5.3c0-2.6-1.4-4.7-2.6-6.2.1 1.6-.6 2.8-1.8 3.4.5-3.2.5-6.6 0-9.9z"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="13.5,2 4.5,13 11,13 9.8,22 19.5,10 12.8,10"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M3 19c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14c2.5.3 4.5 2.2 4.5 5"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 20h8"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 4.5 6v6c0 4.8 3.2 7.8 7.5 9 4.3-1.2 7.5-4.2 7.5-9V6L12 3z"/><polygon points="12,8 14.5,12 12,16 9.5,12" fill="currentColor"/></svg>`,
  ninjas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12,3 14.8,9.2 21,12 14.8,14.8 12,21 9.2,14.8 3,12 9.2,9.2"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>`,
  bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 8h12l1.2 12H4.8L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
  summon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><polygon points="12,5 15,12 12,19 9,12" fill="currentColor" stroke="none"/></svg>`,
  shop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 9h16v11H4z"/><path d="M3 9l2-5h14l2 5"/><path d="M9 14h6"/></svg>`,
  swords: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 17.5-10-10V4h3.5l10 10M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="m9.5 17.5 10-10V4H16l-10 10M11 19l-6-6M8 16l-4 4M5 21l-2-2"/></svg>`,
  dojo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 7h18M5 11h14M7 7v14M17 7v14M12 7v4"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" fill="currentColor" stroke="none"/></svg>`,
  fullscreen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>`,
  exitfs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>`,
};

const ELEMENT_BADGES = {
  fire: `<svg viewBox="0 0 24 24" fill="none"><path d="M12.5 2c.6 3.5-1.1 5.6-2.7 7.1-1.5 1.5-2.8 3.2-2.8 5.6A5 5 0 0 0 12 20a5.2 5.2 0 0 0 5-5.3c0-2.6-1.4-4.7-2.6-6.2.1 1.6-.6 2.8-1.8 3.4.5-3.2.5-6.6-.1-9.9z" fill="#E85D04"/><path d="M12 12c.8 1.5 2 2.4 2 4a2 2 0 0 1-4 0c0-1.4 1.1-2.5 2-4z" fill="#FFE8A3"/></svg>`,
  wind: `<svg viewBox="0 0 24 24" fill="none" stroke="#38C9B8" stroke-width="2.4" stroke-linecap="round"><path d="M4 9h10.5a2.5 2.5 0 1 0-2.4-3.2"/><path d="M3 13h14a3 3 0 1 1-2.8 4"/><path d="M6 17h4.5"/></svg>`,
  lightning: `<svg viewBox="0 0 24 24" fill="none"><polygon points="13.5,2 4.5,13 11.2,13 9.8,22 19.5,10 12.6,10" fill="#F5C542" stroke="#FFF7C2" stroke-width="1"/></svg>`,
};

export function getIcon(name) {
  return ICONS[name] || ICONS.ninjas;
}

export function getElementBadge(element) {
  return ELEMENT_BADGES[element] || ELEMENT_BADGES.fire;
}

/** Inyecta todos los iconos estáticos declarados con [data-icon] */
export function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    const key = el.getAttribute('data-icon');
    if (key && ICONS[key]) {
      el.innerHTML = ICONS[key];
    }
  });
}
