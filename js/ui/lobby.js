/**
 * ui/lobby.js
 * =====================================================================
 * Renderiza el Lobby principal: HUD superior, escenario central con
 * los 6 ninjas sobre plataformas de energía, panel rápido, mini log
 * del sistema y fila inferior fija con exactamente 6 tarjetas.
 * =====================================================================
 */

import { NINJAS_DATA, ELEMENT_META, computeNinjaStats, computeNinjaPower } from '../data/ninjas.js';
import { LOGIN_7_DAYS } from '../data/login7days.js';
import { gameState } from '../core/state.js';
import { getElementBadge } from '../core/icons.js';
import { sfx } from '../core/audio.js';

export function formatNum(n) {
  return Math.round(n).toLocaleString('es-ES');
}

export function renderLobby({ onOpenNinjaModal }) {
  const s = gameState.data;

  // 1. Top HUD
  const lvEl = document.getElementById('player-level');
  const nameEl = document.getElementById('player-name');
  const powerEl = document.getElementById('squad-power');
  const xpFill = document.getElementById('player-xp-fill');
  const xpText = document.getElementById('player-xp-text');
  if (lvEl) lvEl.textContent = `Lv.${s.playerLevel}`;
  if (nameEl) nameEl.textContent = s.playerName;
  if (powerEl) powerEl.textContent = formatNum(gameState.getTotalPower());
  const pct = Math.min(100, Math.round((s.playerXp / Math.max(1, s.playerXpMax)) * 100));
  if (xpFill) xpFill.style.width = `${pct}%`;
  if (xpText) xpText.textContent = `${formatNum(s.playerXp)} / ${formatNum(s.playerXpMax)} XP`;

  document.getElementById('res-stamina').textContent = `${s.stamina}/${s.staminaMax}`;
  document.getElementById('res-gold').textContent = formatNum(s.gold);
  document.getElementById('res-gems').textContent = formatNum(s.gems);
  document.getElementById('res-scrolls').textContent = formatNum(s.scrolls);

  // Notification dots
  const mailDot = document.getElementById('mail-dot');
  if (mailDot) mailDot.hidden = Boolean(s.mailRead);

  const loginDot = document.getElementById('login7-dot');
  if (loginDot) loginDot.hidden = s.claimedLoginDays.length >= LOGIN_7_DAYS.length;

  // 2. Central 6-Ninja Formation Stage
  const stageEl = document.getElementById('lobby-stage');
  if (stageEl) {
    stageEl.innerHTML = NINJAS_DATA.map((ninja, idx) => {
      const lv = gameState.getNinjaLevel(ninja.id);
      const isSelected = s.selectedNinjaId === ninja.id;
      const stars = '★'.repeat(ninja.stars);
      return `
        <div class="stage-ninja ${isSelected ? 'is-selected' : ''}"
             data-slot="${idx}"
             data-id="${ninja.id}"
             data-element="${ninja.element}"
             role="button"
             tabindex="0"
             aria-label="${ninja.name}, Nivel ${lv}">
          <div class="stage-ninja__label">
            <div class="stage-ninja__name-row">
              <span class="stage-ninja__el">${getElementBadge(ninja.element)}</span>
              <span>${ninja.name}</span>
              <span class="stage-ninja__lv">Lv.${lv}</span>
            </div>
            <div class="stage-ninja__stars">${stars}</div>
          </div>
          <div class="stage-ninja__body">
            <div class="stage-ninja__aura" aria-hidden="true"></div>
            <img class="stage-ninja__sprite" src="${ninja.spriteUrl}" alt="${ninja.name}" draggable="false" />
            <div class="stage-ninja__ring" aria-hidden="true"></div>
          </div>
        </div>
      `;
    }).join('');

    stageEl.querySelectorAll('.stage-ninja').forEach((node) => {
      node.addEventListener('click', () => {
        const id = node.getAttribute('data-id');
        sfx.select();
        gameState.data.selectedNinjaId = id;
        gameState.save();
        showQuickInfo(id, onOpenNinjaModal);
      });
    });
  }

  // 3. Bottom-left System Log
  const logEl = document.getElementById('system-log-list');
  if (logEl) {
    logEl.innerHTML = s.logs.slice(0, 4).map((entry) => `
      <div class="system-log__item">
        <span class="system-log__tag">${entry.tag}</span>${entry.text}
      </div>
    `).join('');
  }

  // 4. Bottom Fixed Row: EXACTLY 6 Squad Cards
  const rowEl = document.getElementById('lobby-squad-row');
  if (rowEl) {
    rowEl.innerHTML = NINJAS_DATA.map((ninja) => {
      const lv = gameState.getNinjaLevel(ninja.id);
      const isSelected = s.selectedNinjaId === ninja.id;
      const energyPct = ninja.id === 'kaelen' || ninja.id === 'tetsuro' ? 92 : 70;
      return `
        <button class="squad-card ${isSelected ? 'is-selected' : ''}"
                type="button"
                data-ninja-card="${ninja.id}"
                aria-label="Ver detalles de ${ninja.name}">
          <div class="squad-card__media">
            <img class="squad-card__img ${ninja.isSvg ? 'squad-card__img--svg' : ''}"
                 src="${ninja.portraitUrl}"
                 alt="${ninja.name}"
                 draggable="false" />
            <span class="squad-card__el">${getElementBadge(ninja.element)}</span>
            <span class="squad-card__lv">Lv.${lv}</span>
          </div>
          <div class="squad-card__name">${ninja.name}</div>
          <div class="squad-card__bars">
            <div class="mini-bar"><div class="mini-bar__fill--hp" style="width:100%;"></div></div>
            <div class="mini-bar"><div class="mini-bar__fill--en" style="width:${energyPct}%;"></div></div>
          </div>
        </button>
      `;
    }).join('');

    rowEl.querySelectorAll('[data-ninja-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-ninja-card');
        sfx.click();
        gameState.data.selectedNinjaId = id;
        gameState.save();
        onOpenNinjaModal(id);
      });
    });
  }

  // Refresh quick info if currently visible
  const qi = document.getElementById('quick-info-card');
  if (qi && !qi.hidden && s.selectedNinjaId) {
    showQuickInfo(s.selectedNinjaId, onOpenNinjaModal);
  }
}

export function showQuickInfo(ninjaId, onOpenNinjaModal) {
  const qi = document.getElementById('quick-info-card');
  const ninja = NINJAS_DATA.find((n) => n.id === ninjaId);
  if (!qi || !ninja) return;

  const lv = gameState.getNinjaLevel(ninja.id);
  const stats = computeNinjaStats(ninja, lv);
  const power = computeNinjaPower(ninja, lv);
  const el = ELEMENT_META[ninja.element];

  qi.hidden = false;
  qi.innerHTML = `
    <div class="qi-head">
      <div class="qi-title">${ninja.name} · Lv.${lv}</div>
      <button class="qi-close" type="button" aria-label="Cerrar">×</button>
    </div>
    <div class="qi-meta">${el.label} · ${ninja.role} · Poder <b>${formatNum(power)}</b></div>
    <div class="qi-stats">
      <div class="qi-stat"><span>HP</span><b>${formatNum(stats.hp)}</b></div>
      <div class="qi-stat"><span>ATK</span><b>${formatNum(stats.atk)}</b></div>
      <div class="qi-stat"><span>DEF</span><b>${formatNum(stats.def)}</b></div>
      <div class="qi-stat"><span>SPD</span><b>${stats.spd}</b></div>
    </div>
    <button class="qi-btn" type="button" id="qi-open-detail">Subir de Nivel / Habilidades</button>
  `;

  qi.querySelector('.qi-close').addEventListener('click', (e) => {
    e.stopPropagation();
    qi.hidden = true;
  });

  qi.querySelector('#qi-open-detail').addEventListener('click', () => {
    sfx.click();
    qi.hidden = true;
    onOpenNinjaModal(ninja.id);
  });
}
