/**
 * ui/ninjaModal.js
 * =====================================================================
 * Modal de detalles de ninja: atributos (HP, ATK, DEF, Velocidad),
 * habilidades elementales y botón funcional para Subir de Nivel con Oro.
 * =====================================================================
 */

import { NINJAS_DATA, ELEMENT_META, computeNinjaStats, getLevelUpCost, computeNinjaPower } from '../data/ninjas.js';
import { gameState } from '../core/state.js';
import { sfx } from '../core/audio.js';
import { formatNum } from './lobby.js';

export function openNinjaModal(ninjaId, { modalLayer, closeModal, toast }) {
  const ninja = NINJAS_DATA.find((n) => n.id === ninjaId);
  if (!ninja) return;

  const render = () => {
    const lv = gameState.getNinjaLevel(ninja.id);
    const stats = computeNinjaStats(ninja, lv);
    const cost = getLevelUpCost(lv);
    const power = computeNinjaPower(ninja, lv);
    const canAfford = gameState.data.gold >= cost;
    const elMeta = ELEMENT_META[ninja.element];

    modalLayer.hidden = false;
    modalLayer.innerHTML = `
      <div class="modal-panel ninja-modal-panel" role="dialog" aria-modal="true" aria-label="Detalles de ${ninja.name}">
        <div class="modal-header">
          <div class="modal-title">
            <span class="modal-title__accent"></span>
            <span>${ninja.name} — ${ninja.title}</span>
          </div>
          <button class="modal-close" type="button" aria-label="Cerrar">×</button>
        </div>
        <div class="modal-body">
          <div class="ninja-detail-grid">
            <div class="ninja-detail-art" data-element="${ninja.element}">
              <img src="${ninja.spriteUrl}" alt="${ninja.name}" />
            </div>
            <div class="ninja-detail-info">
              <div class="nd-header">
                <div>
                  <h2 class="nd-name">${ninja.name}</h2>
                  <div class="nd-sub">${'★'.repeat(ninja.stars)} · Elemento ${elMeta.label} · ${ninja.role}</div>
                </div>
                <div class="nd-level-tag">Lv.${lv}</div>
              </div>

              <div class="nd-stats-grid">
                <div class="nd-stat-box"><span>HP</span><strong>${formatNum(stats.hp)}</strong></div>
                <div class="nd-stat-box"><span>ATK</span><strong>${formatNum(stats.atk)}</strong></div>
                <div class="nd-stat-box"><span>DEF</span><strong>${formatNum(stats.def)}</strong></div>
                <div class="nd-stat-box"><span>VEL</span><strong>${stats.spd}</strong></div>
              </div>

              <div class="nd-skills">
                <div class="nd-skill-card">
                  <div class="nd-skill-title">Técnica Básica — ${ninja.basicSkill.name}</div>
                  <div class="nd-skill-desc">${ninja.basicSkill.desc}</div>
                </div>
                <div class="nd-skill-card nd-skill-card--ult">
                  <div class="nd-skill-title">Habilidad Definitiva — ${ninja.ultimate.name} (${ninja.ultimate.hits} Hit!)</div>
                  <div class="nd-skill-desc">${ninja.ultimate.desc}</div>
                </div>
              </div>

              <div class="nd-actions">
                <div class="nd-cost">
                  Poder actual: <strong>${formatNum(power)}</strong><br />
                  Costo de mejora: <strong>${formatNum(cost)} Oro</strong> (Tienes ${formatNum(gameState.data.gold)})
                </div>
                <button class="btn-gold" type="button" id="btn-levelup-ninja" ${canAfford ? '' : 'disabled'}>
                  SUBIR A LV.${lv + 1}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    modalLayer.querySelector('.modal-close').addEventListener('click', () => {
      sfx.click();
      closeModal();
    });

    const lvBtn = modalLayer.querySelector('#btn-levelup-ninja');
    if (lvBtn) {
      lvBtn.addEventListener('click', () => {
        if (gameState.data.gold < cost) {
          toast('Oro insuficiente para mejorar.');
          return;
        }
        gameState.data.gold -= cost;
        gameState.data.ninjaLevels[ninja.id] = lv + 1;
        gameState.addLog('[Mejora]', `${ninja.name} subió a Nivel ${lv + 1}.`);
        sfx.levelUp();
        toast(`¡${ninja.name} alcanzó Nivel ${lv + 1}!`, 'fire');
        render();
      });
    }
  };

  render();
}
