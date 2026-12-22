/**
 * ui/login7Modal.js
 * =====================================================================
 * Modal panorámico de Login 7 Días:
 * - Columna izquierda: retrato grande sobre estandarte crema y dorado (#D4A338),
 *   insignia LOGIN 1st DAY..7th DAY y título vertical decorativo.
 * - Columna derecha: vista previa animada de combate mostrando la definitiva
 *   del día + selector días 1..7 + botón reclamar guardado en localStorage.
 * =====================================================================
 */

import { NINJAS_DATA } from '../data/ninjas.js';
import { LOGIN_7_DAYS } from '../data/login7days.js';
import { gameState } from '../core/state.js';
import { sfx } from '../core/audio.js';
import { formatNum } from './lobby.js';
import { triggerUltimateFx } from './battle.js';

export function openLogin7Modal({ modalLayer, closeModal, toast }) {
  // Start on first unclaimed day, else day 1
  let activeDay = 1;
  const firstUnclaimed = LOGIN_7_DAYS.find((d) => !gameState.data.claimedLoginDays.includes(d.day));
  if (firstUnclaimed) activeDay = firstUnclaimed.day;

  let fxTimer = 0;

  const stopPreviewLoop = () => {
    if (fxTimer) {
      clearTimeout(fxTimer);
      fxTimer = 0;
    }
  };

  const render = () => {
    stopPreviewLoop();
    const entry = LOGIN_7_DAYS.find((d) => d.day === activeDay) || LOGIN_7_DAYS[0];
    const ninja = NINJAS_DATA.find((n) => n.id === entry.ninjaId) || NINJAS_DATA[0];
    const claimed = gameState.data.claimedLoginDays.includes(entry.day);

    modalLayer.hidden = false;
    modalLayer.innerHTML = `
      <div class="modal-panel login7-panel" role="dialog" aria-modal="true" aria-label="Login 7 días">
        <button class="modal-close login7-close" type="button" aria-label="Cerrar">×</button>
        <div class="login7-layout">
          <!-- Left curved cream & gold banner -->
          <div class="login7-banner">
            <div class="login7-day-ribbon">
              <span class="login7-day-ribbon__kicker">RECOMPENSA DIARIA</span>
              <div class="login7-day-ribbon__main">${entry.badge}</div>
            </div>
            <div class="login7-vertical-title" aria-hidden="true">
              ${entry.verticalTitle}
              <span class="login7-vertical-sub">${entry.verticalSub}</span>
            </div>
            <img class="login7-hero-img" src="${ninja.spriteUrl}" alt="${ninja.name}" />
            <div class="login7-banner-tag">${ninja.name} · ${ninja.title}</div>
          </div>

          <!-- Right live combat showcase + 7 day selector -->
          <div class="login7-main">
            <div class="login7-heading">
              <h2>LOGIN 7 DÍAS — SHOWCASE SHINOBI</h2>
              <p>Explora las 7 habilidades definitivas destacadas y reclama tus recompensas diarias.</p>
            </div>

            <div class="login7-preview" id="login7-preview-stage">
              <span class="preview-ult-badge">ULT: ${entry.ultOverrideName}</span>
              <button class="preview-replay-btn" type="button" id="btn-replay-ult">Repetir FX</button>
              <img class="preview-actor preview-actor--hero" src="${ninja.spriteUrl}" alt="${ninja.name}" />
              <img class="preview-actor preview-actor--dummy" src="assets/img/enemies/boss-shogun.svg" alt="Objetivo de práctica" />
              <div class="ult-fx-layer" id="login7-fx-layer"></div>
            </div>

            <div class="login7-days" role="tablist" aria-label="Días de login">
              ${LOGIN_7_DAYS.map((d) => {
                const isClaimed = gameState.data.claimedLoginDays.includes(d.day);
                const isActive = d.day === activeDay;
                return `
                  <button class="day-tab ${isActive ? 'is-active' : ''} ${isClaimed ? 'is-claimed' : ''}"
                          type="button"
                          role="tab"
                          aria-selected="${isActive}"
                          data-day="${d.day}">
                    <span class="day-tab__num">DÍA ${d.day}</span>
                    <span class="day-tab__reward">${d.rewardLabel}</span>
                    ${isClaimed ? '<span class="day-tab__check">✓</span>' : ''}
                  </button>
                `;
              }).join('')}
            </div>

            <div class="login7-footer">
              <div class="login7-reward-summary">
                ${entry.rewards.gold ? `<span class="reward-pill">+${formatNum(entry.rewards.gold)} Oro</span>` : ''}
                ${entry.rewards.gems ? `<span class="reward-pill">+${formatNum(entry.rewards.gems)} Gemas</span>` : ''}
                ${entry.rewards.scrolls ? `<span class="reward-pill">+${entry.rewards.scrolls} Perg.</span>` : ''}
              </div>
              <button class="btn-gold" type="button" id="btn-claim-day" ${claimed ? 'disabled' : ''}>
                ${claimed ? 'RECLAMADO ✓' : `RECLAMAR DÍA ${entry.day}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const playPreview = () => {
      const layer = modalLayer.querySelector('#login7-fx-layer');
      if (!layer) return;
      triggerUltimateFx(layer, entry.ultType, ninja, entry.ultOverrideName);
    };

    // Play immediately + gentle loop replay
    fxTimer = window.setTimeout(playPreview, 180);

    modalLayer.querySelector('#btn-replay-ult').addEventListener('click', () => {
      sfx.ult();
      playPreview();
    });

    modalLayer.querySelector('.login7-close').addEventListener('click', () => {
      stopPreviewLoop();
      sfx.click();
      closeModal();
    });

    modalLayer.querySelectorAll('.day-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeDay = Number(tab.getAttribute('data-day'));
        sfx.select();
        render();
      });
    });

    const claimBtn = modalLayer.querySelector('#btn-claim-day');
    if (claimBtn && !claimed) {
      claimBtn.addEventListener('click', () => {
        gameState.data.claimedLoginDays.push(entry.day);
        gameState.data.gold += entry.rewards.gold || 0;
        gameState.data.gems += entry.rewards.gems || 0;
        gameState.data.scrolls += entry.rewards.scrolls || 0;
        gameState.addLog('[Login]', `Reclamado Día ${entry.day}: ${entry.rewardLabel}.`);
        sfx.reward();
        toast(`¡Recompensa Día ${entry.day} reclamada!`, 'fire');
        render();
      });
    }
  };

  render();
}
