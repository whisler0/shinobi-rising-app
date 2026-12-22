/**
 * core/state.js
 * =====================================================================
 * Persistencia local en localStorage (Oro, Gemas, Pergaminos, Stamina,
 * XP, niveles de los 6 ninjas, Login 7 días y registro de actividad).
 * =====================================================================
 */

import { NINJAS_DATA, computeNinjaPower } from '../data/ninjas.js';

const STORAGE_KEY = 'shinobi_rising_save_v1';

function createDefaultState() {
  const ninjaLevels = {};
  NINJAS_DATA.forEach((n) => {
    ninjaLevels[n.id] = n.initialLevel;
  });

  return {
    playerName: 'Kaito_SR',
    playerLevel: 18,
    playerXp: 380,
    playerXpMax: 1000,
    gold: 18500,
    gems: 1250,
    scrolls: 12,
    stamina: 128,
    staminaMax: 150,
    soundEnabled: true,
    selectedNinjaId: 'kaelen',
    ninjaLevels,
    claimedLoginDays: [],
    claimedMissions: [],
    mailRead: false,
    battlesWon: 0,
    logs: [
      { tag: '[Sistema]', text: 'Bienvenido a Shinobi Rising — Escuadrón listo.' },
      { tag: '[Evento]', text: 'Login 7 días activo: reclama tu recompensa diaria.' },
      { tag: '[Aviso]', text: 'La Arena Volcánica espera tu desafío.' },
    ],
  };
}

class GameState {
  constructor() {
    this.data = this._load();
    this.listeners = new Set();
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        ...base,
        ...parsed,
        ninjaLevels: { ...base.ninjaLevels, ...(parsed.ninjaLevels || {}) },
        claimedLoginDays: Array.isArray(parsed.claimedLoginDays) ? parsed.claimedLoginDays : [],
        claimedMissions: Array.isArray(parsed.claimedMissions) ? parsed.claimedMissions : [],
        logs: Array.isArray(parsed.logs) && parsed.logs.length ? parsed.logs : base.logs,
      };
    } catch {
      return createDefaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore quota errors in private browsing
    }
    this.listeners.forEach((fn) => fn(this.data));
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  getNinjaLevel(id) {
    return this.data.ninjaLevels[id] || 1;
  }

  getTotalPower() {
    return NINJAS_DATA.reduce((sum, n) => sum + computeNinjaPower(n, this.getNinjaLevel(n.id)), 0);
  }

  addLog(tag, text) {
    this.data.logs.unshift({ tag, text });
    if (this.data.logs.length > 6) {
      this.data.logs = this.data.logs.slice(0, 6);
    }
    this.save();
  }

  addXp(amount) {
    this.data.playerXp += amount;
    let leveledUp = false;
    while (this.data.playerXp >= this.data.playerXpMax) {
      this.data.playerXp -= this.data.playerXpMax;
      this.data.playerLevel += 1;
      this.data.playerXpMax = Math.round(this.data.playerXpMax * 1.18);
      this.data.stamina = this.data.staminaMax;
      leveledUp = true;
    }
    if (leveledUp) {
      this.addLog('[Nivel]', `¡Subiste al Nivel ${this.data.playerLevel}! Energía restaurada.`);
    } else {
      this.save();
    }
    return leveledUp;
  }

  resetSave() {
    this.data = createDefaultState();
    this.save();
  }
}

export const gameState = new GameState();
