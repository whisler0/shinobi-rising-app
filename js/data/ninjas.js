/**
 * data/ninjas.js
 * =====================================================================
 * Módulo central editable de los 6 ninjas originales de Shinobi Rising.
 * Para cambiar sprites finales PNG en la Fase 2, basta actualizar
 * `spriteUrl`, `portraitUrl` e `isSvg: false`.
 * =====================================================================
 */

export const ELEMENT_META = {
  fire: {
    id: 'fire',
    label: 'Fuego',
    color: '#E85D04',
  },
  wind: {
    id: 'wind',
    label: 'Viento',
    color: '#38C9B8',
  },
  lightning: {
    id: 'lightning',
    label: 'Rayo',
    color: '#F5C542',
  },
};

export const NINJAS_DATA = [
  {
    id: 'kuroha',
    name: 'Kuroha',
    title: 'Vórtice Silente',
    element: 'wind',
    role: 'Vanguardia / Control',
    stars: 5,
    initialLevel: 20,
    spriteUrl: 'assets/img/ninjas/kuroha.svg',
    portraitUrl: 'assets/img/ninjas/kuroha.svg',
    isSvg: true,
    baseStats: { hp: 3100, atk: 390, def: 280, spd: 138 },
    growth: { hp: 220, atk: 28, def: 22, spd: 3 },
    basicSkill: {
      name: 'Hoz del Vacío',
      desc: 'Corta al enemigo frontal con cadenas de viento y reduce su ritmo.',
    },
    ultimate: {
      name: 'Vórtice de Gravedad Oscura',
      type: 'vortex',
      hits: 8,
      powerMult: 3.1,
      desc: 'Invoca un vórtice oscuro con ondas de choque que comprime al equipo enemigo.',
    },
  },
  {
    id: 'soraia',
    name: 'Soraia',
    title: 'Pluma Tempestuosa',
    element: 'wind',
    role: 'Tiradora / Soporte',
    stars: 5,
    initialLevel: 19,
    spriteUrl: 'assets/img/ninjas/soraia.png',
    portraitUrl: 'assets/img/ninjas/soraia-portrait.jpg',
    isSvg: false,
    baseStats: { hp: 2450, atk: 430, def: 195, spd: 152 },
    growth: { hp: 165, atk: 34, def: 15, spd: 4 },
    basicSkill: {
      name: 'Abanico Cortante',
      desc: 'Lanza ráfagas cortantes y restaura ligeramente el vigor de un aliado.',
      heals: true,
    },
    ultimate: {
      name: 'Tormenta de Plumas Cortantes',
      type: 'blades',
      hits: 11,
      powerMult: 3.35,
      desc: 'Desata una tormenta de cuchillas de viento con múltiples golpes rápidos.',
    },
  },
  {
    id: 'kaelen',
    name: 'Kaelen',
    title: 'Hoja de Brasas',
    element: 'fire',
    role: 'Capitán / Asesino',
    stars: 6,
    initialLevel: 22,
    spriteUrl: 'assets/img/ninjas/kaelen.png',
    portraitUrl: 'assets/img/ninjas/kaelen-portrait.jpg',
    isSvg: false,
    baseStats: { hp: 2950, atk: 495, def: 235, spd: 164 },
    growth: { hp: 205, atk: 40, def: 18, spd: 5 },
    basicSkill: {
      name: 'Doble Kunai Ígneo',
      desc: 'Asesta dos cortes ardientes con probabilidad crítica elevada.',
    },
    ultimate: {
      name: 'Dragón de Ceniza Carmesí',
      type: 'dragon',
      hits: 9,
      powerMult: 3.85,
      desc: 'Libera un aura carmesí y una ráfaga de dragón de fuego sobre todo el campo.',
    },
  },
  {
    id: 'tetsuro',
    name: 'Tetsuro',
    title: 'Relámpago Dorado',
    element: 'lightning',
    role: 'Duelista / Burst',
    stars: 6,
    initialLevel: 21,
    spriteUrl: 'assets/img/ninjas/tetsuro.png',
    portraitUrl: 'assets/img/ninjas/tetsuro-portrait.jpg',
    isSvg: false,
    baseStats: { hp: 2780, atk: 480, def: 225, spd: 170 },
    growth: { hp: 188, atk: 38, def: 17, spd: 5 },
    basicSkill: {
      name: 'Tajo Voltaico',
      desc: 'Desenfunda la katana cargada de estática penetrando la armadura.',
    },
    ultimate: {
      name: 'Corte de Ojo Voltaico',
      type: 'eyecutin',
      hits: 7,
      powerMult: 3.75,
      desc: 'Franja oscura de enfoque con un destello horizontal de rayo devastador.',
    },
  },
  {
    id: 'akane',
    name: 'Akane',
    title: 'Soberana Meteoro',
    element: 'fire',
    role: 'Maga / AoE',
    stars: 5,
    initialLevel: 19,
    spriteUrl: 'assets/img/ninjas/akane.svg',
    portraitUrl: 'assets/img/ninjas/akane.svg',
    isSvg: true,
    baseStats: { hp: 2380, atk: 465, def: 185, spd: 146 },
    growth: { hp: 158, atk: 36, def: 14, spd: 4 },
    basicSkill: {
      name: 'Talismán de Fuego',
      desc: 'Detona sellos incandescentes que infligen daño en área.',
    },
    ultimate: {
      name: 'Doble Meteoro Incandescente',
      type: 'meteors',
      hits: 10,
      powerMult: 3.9,
      desc: 'Hace descender dos meteoros incandescentes sobre la formación enemiga.',
    },
  },
  {
    id: 'haruki',
    name: 'Haruki',
    title: 'Destello Astral',
    element: 'lightning',
    role: 'Asesino / Velocidad',
    stars: 5,
    initialLevel: 18,
    spriteUrl: 'assets/img/ninjas/haruki.svg',
    portraitUrl: 'assets/img/ninjas/haruki.svg',
    isSvg: true,
    baseStats: { hp: 2520, atk: 445, def: 198, spd: 182 },
    growth: { hp: 170, atk: 35, def: 15, spd: 6 },
    basicSkill: {
      name: 'Paso Relámpago',
      desc: 'Golpea y regresa al instante con sus dagas curvas gemelas.',
    },
    ultimate: {
      name: 'Destello de Teletransporte',
      type: 'flashline',
      hits: 12,
      powerMult: 3.45,
      desc: 'Traza una línea eléctrica a través del escuadrón rival con múltiples impactos.',
    },
  },
];

/** Calcula estadísticas actuales según el nivel del ninja */
export function computeNinjaStats(ninja, level) {
  const lvOffset = Math.max(0, level - 1);
  return {
    hp: Math.round(ninja.baseStats.hp + ninja.growth.hp * lvOffset),
    atk: Math.round(ninja.baseStats.atk + ninja.growth.atk * lvOffset),
    def: Math.round(ninja.baseStats.def + ninja.growth.def * lvOffset),
    spd: Math.round(ninja.baseStats.spd + ninja.growth.spd * lvOffset),
  };
}

/** Calcula costo en Oro para subir de nivel */
export function getLevelUpCost(level) {
  return 600 + level * 180;
}

/** Calcula el poder individual de un ninja */
export function computeNinjaPower(ninja, level) {
  const s = computeNinjaStats(ninja, level);
  return Math.round(s.hp * 0.65 + s.atk * 5.2 + s.def * 3.1 + s.spd * 8.4 + ninja.stars * 420);
}
