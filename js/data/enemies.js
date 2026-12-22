/**
 * data/enemies.js
 * =====================================================================
 * Oleadas enemigas (Wave 1/3 a Wave 3/3) para la arena de combate.
 * =====================================================================
 */

export const BATTLE_WAVES = [
  {
    wave: 1,
    bossName: 'Escuadrón Ronin',
    bossAvatar: 'assets/img/enemies/ronin.svg',
    speed: 64120,
    enemies: [
      { id: 'w1-1', name: 'Ronin Sombrío', spriteUrl: 'assets/img/enemies/ronin.svg', hp: 16500, atk: 520, isBoss: false, x: 70, y: 80 },
      { id: 'w1-2', name: 'Centinela Gris', spriteUrl: 'assets/img/enemies/sentinel.svg', hp: 21500, atk: 610, isBoss: false, x: 83, y: 69 },
      { id: 'w1-3', name: 'Ronin Filo', spriteUrl: 'assets/img/enemies/ronin.svg', hp: 16500, atk: 540, isBoss: false, x: 90, y: 88 },
    ],
  },
  {
    wave: 2,
    bossName: 'Guardia de Ceniza',
    bossAvatar: 'assets/img/enemies/sentinel.svg',
    speed: 71840,
    enemies: [
      { id: 'w2-1', name: 'Centinela Ígneo', spriteUrl: 'assets/img/enemies/sentinel.svg', hp: 25500, atk: 690, isBoss: false, x: 69, y: 83 },
      { id: 'w2-2', name: 'Ronin Carmesí', spriteUrl: 'assets/img/enemies/ronin.svg', hp: 20500, atk: 630, isBoss: false, x: 82, y: 68 },
      { id: 'w2-3', name: 'Centinela Férreo', spriteUrl: 'assets/img/enemies/sentinel.svg', hp: 28000, atk: 740, isBoss: true, x: 89, y: 86 },
    ],
  },
  {
    wave: 3,
    bossName: 'Shogun Obsidiana',
    bossAvatar: 'assets/img/enemies/boss-shogun.svg',
    speed: 79410,
    enemies: [
      { id: 'w3-1', name: 'Guardia Ronin', spriteUrl: 'assets/img/enemies/ronin.svg', hp: 22000, atk: 650, isBoss: false, x: 69, y: 74 },
      { id: 'w3-2', name: 'Shogun Obsidiana', spriteUrl: 'assets/img/enemies/boss-shogun.svg', hp: 52000, atk: 920, isBoss: true, x: 84, y: 86 },
    ],
  },
];
