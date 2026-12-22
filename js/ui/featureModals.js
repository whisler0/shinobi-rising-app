/**
 * ui/featureModals.js
 * =====================================================================
 * Modales ligeros interactivos para los accesos secundarios del Lobby:
 * Eventos, Mejora de Poder, Amigos, Ranking, Clan, Ninjas, Mochila,
 * Invocar, Tienda, Misiones, Dojo, Correo y Ajustes.
 * =====================================================================
 */

import { NINJAS_DATA, ELEMENT_META, getLevelUpCost } from '../data/ninjas.js';
import { gameState } from '../core/state.js';
import { sfx } from '../core/audio.js';
import { formatNum } from './lobby.js';

const COMING_SOON = {
  amigos: {
    title: 'Amigos',
    heading: 'Red de Escuadrones',
    desc: 'Agrega aliados, envía energía diaria y comparte formaciones en la Fase 2 con servidor conectado.',
  },
  ranking: {
    title: 'Ranking',
    heading: 'Tabla de Clasificación Global',
    desc: 'Compite por el primer puesto del Dojo según el Poder Total de tu escuadrón y oleadas superadas.',
  },
  clan: {
    title: 'Clan',
    heading: 'Alianza Shinobi',
    desc: 'Crea o únete a un clan para desbloquear incursiones cooperativas y cofres semanales.',
  },
};

export function openFeatureModal(key, { modalLayer, closeModal, toast, onOpenNinjaModal, onStartBattle }) {
  const renderShell = (title, bodyHtml) => {
    modalLayer.hidden = false;
    modalLayer.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true" aria-label="${title}">
        <div class="modal-header">
          <div class="modal-title">
            <span class="modal-title__accent"></span>
            <span>${title}</span>
          </div>
          <button class="modal-close" type="button" aria-label="Cerrar">×</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
      </div>
    `;
    modalLayer.querySelector('.modal-close').addEventListener('click', () => {
      sfx.click();
      closeModal();
    });
  };

  if (COMING_SOON[key]) {
    const info = COMING_SOON[key];
    renderShell(info.title, `
      <div class="coming-soon-box">
        <span class="coming-soon-badge">PRÓXIMAMENTE</span>
        <h3>${info.heading}</h3>
        <p>${info.desc}</p>
        <p>Tu poder actual: <strong style="color:#F4CE6A">${formatNum(gameState.getTotalPower())}</strong> · Victorias: <strong style="color:#F4CE6A">${gameState.data.battlesWon}</strong></p>
      </div>
    `);
    return;
  }

  switch (key) {
    case 'ninjas': {
      renderShell('Escuadrón de 6 Ninjas', `
        <div class="roster-grid">
          ${NINJAS_DATA.map((n) => `
            <button class="roster-card" type="button" data-pick="${n.id}">
              <img class="roster-card__img" src="${n.portraitUrl}" alt="${n.name}" />
              <div>
                <div class="roster-card__name">${n.name} · Lv.${gameState.getNinjaLevel(n.id)}</div>
                <div class="roster-card__meta">${ELEMENT_META[n.element].label} · ${n.role}</div>
              </div>
            </button>
          `).join('')}
        </div>
      `);
      modalLayer.querySelectorAll('[data-pick]').forEach((b) => {
        b.addEventListener('click', () => {
          sfx.click();
          onOpenNinjaModal(b.getAttribute('data-pick'));
        });
      });
      break;
    }

    case 'mejora': {
      renderShell('Mejora de Poder', `
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-card__title">Entrenamiento Rápido (+1 Nivel)</div>
            <div class="feature-card__desc">Mejora al ninja con menor nivel usando Oro automáticamente para elevar el poder global.</div>
            <button class="btn-gold" type="button" id="btn-quick-boost">Subir Ninja más Bajo</button>
          </div>
          <div class="feature-card">
            <div class="feature-card__title">Prueba de Combate</div>
            <div class="feature-card__desc">Supera las 3 oleadas de la Arena Volcánica para conseguir Oro y XP de jugador.</div>
            <button class="btn-gold" type="button" id="btn-go-battle">Ir a Batalla</button>
          </div>
        </div>
      `);
      modalLayer.querySelector('#btn-quick-boost').addEventListener('click', () => {
        const sorted = [...NINJAS_DATA].sort((a, b) => gameState.getNinjaLevel(a.id) - gameState.getNinjaLevel(b.id));
        const target = sorted[0];
        const lv = gameState.getNinjaLevel(target.id);
        const cost = getLevelUpCost(lv);
        if (gameState.data.gold < cost) {
          toast(`Necesitas ${formatNum(cost)} Oro.`);
          return;
        }
        gameState.data.gold -= cost;
        gameState.data.ninjaLevels[target.id] = lv + 1;
        gameState.addLog('[Poder]', `${target.name} subió a Lv.${lv + 1}.`);
        sfx.levelUp();
        toast(`¡${target.name} subió a Lv.${lv + 1}!`, 'fire');
        openFeatureModal('mejora', { modalLayer, closeModal, toast, onOpenNinjaModal, onStartBattle });
      });
      modalLayer.querySelector('#btn-go-battle').addEventListener('click', () => {
        closeModal();
        onStartBattle();
      });
      break;
    }

    case 'eventos': {
      renderShell('Eventos Activos', `
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-card__title">Desafío de la Grieta Ígnea</div>
            <div class="feature-card__desc">Completa las 3 oleadas con el Shogun Obsidiana y duplica las recompensas de XP.</div>
            <button class="btn-gold" type="button" id="ev-battle">Participar</button>
          </div>
          <div class="feature-card">
            <div class="feature-card__title">Festival de Brasas</div>
            <div class="feature-card__desc">Todos los ninjas de Fuego, Viento y Rayo están listos para su exhibición en el Login 7 días.</div>
            <button class="btn-ghost" type="button" id="ev-claim">Recoger Bono (+1,000 Oro)</button>
          </div>
        </div>
      `);
      modalLayer.querySelector('#ev-battle').addEventListener('click', () => {
        closeModal();
        onStartBattle();
      });
      modalLayer.querySelector('#ev-claim').addEventListener('click', (e) => {
        gameState.data.gold += 1000;
        gameState.addLog('[Evento]', 'Recibiste +1,000 Oro del Festival de Brasas.');
        sfx.reward();
        toast('+1,000 Oro recibidos', 'fire');
        e.currentTarget.disabled = true;
      });
      break;
    }

    case 'misiones': {
      const missions = [
        { id: 'm1', title: 'Entrena tu Escuadrón', desc: 'Visita el menú de detalles o mejora a un ninja.', reward: 2000, done: true },
        { id: 'm2', title: 'Victoria en la Arena', desc: 'Completa 1 batalla de 3 oleadas.', reward: 3500, done: gameState.data.battlesWon >= 1 },
        { id: 'm3', title: 'Lealtad Shinobi', desc: 'Reclama al menos 1 día del Login 7 días.', reward: 3000, done: gameState.data.claimedLoginDays.length >= 1 },
      ];
      renderShell('Misiones Diarias', `
        <div class="feature-grid">
          ${missions.map((m) => {
            const isClaimed = gameState.data.claimedMissions.includes(m.id);
            return `
              <div class="feature-card">
                <div class="feature-card__title">${m.title}</div>
                <div class="feature-card__desc">${m.desc}</div>
                <button class="btn-gold" type="button" data-mission="${m.id}" data-reward="${m.reward}" ${(m.done && !isClaimed) ? '' : 'disabled'}>
                  ${isClaimed ? 'Completada ✓' : m.done ? `Reclamar +${formatNum(m.reward)} Oro` : 'En progreso'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `);
      modalLayer.querySelectorAll('[data-mission]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-mission');
          const rw = Number(btn.getAttribute('data-reward'));
          gameState.data.claimedMissions.push(id);
          gameState.data.gold += rw;
          gameState.addLog('[Misión]', `Recompensa reclamada: +${formatNum(rw)} Oro.`);
          sfx.reward();
          toast(`+${formatNum(rw)} Oro de misión`, 'fire');
          openFeatureModal('misiones', { modalLayer, closeModal, toast, onOpenNinjaModal, onStartBattle });
        });
      });
      break;
    }

    case 'invocar': {
      renderShell('Altar de Invocación', `
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-card__title">Invocación de Pergamino</div>
            <div class="feature-card__desc">Consume 1 Pergamino para invocar fragmentos y +2,500 Oro de bonificación.</div>
            <button class="btn-gold" type="button" id="btn-summon-1" ${gameState.data.scrolls >= 1 ? '' : 'disabled'}>
              Invocar x1 (${gameState.data.scrolls} disp.)
            </button>
          </div>
          <div class="feature-card">
            <div class="feature-card__title">Tasa Destacada</div>
            <div class="feature-card__desc">El banner principal presenta al equipo original de 6 ninjas. Nuevos héroes llegarán en la Fase 2.</div>
          </div>
        </div>
      `);
      const sBtn = modalLayer.querySelector('#btn-summon-1');
      if (sBtn) {
        sBtn.addEventListener('click', () => {
          gameState.data.scrolls -= 1;
          gameState.data.gold += 2500;
          const pick = NINJAS_DATA[Math.floor(Math.random() * NINJAS_DATA.length)];
          gameState.addLog('[Invocar]', `Eco obtenido de ${pick.name} + 2,500 Oro.`);
          sfx.reward();
          toast(`¡Eco de ${pick.name}! +2,500 Oro`, 'fire');
          openFeatureModal('invocar', { modalLayer, closeModal, toast, onOpenNinjaModal, onStartBattle });
        });
      }
      break;
    }

    case 'tienda': {
      renderShell('Tienda Shinobi', `
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-card__title">Bolsa de Oro (+6,000)</div>
            <div class="feature-card__desc">Canjea 120 Gemas por Oro para subir de nivel a tu escuadrón.</div>
            <button class="btn-gold" type="button" id="buy-gold" ${gameState.data.gems >= 120 ? '' : 'disabled'}>120 Gemas</button>
          </div>
          <div class="feature-card">
            <div class="feature-card__title">Paquete de Pergaminos (x3)</div>
            <div class="feature-card__desc">Canjea 200 Gemas por 3 Pergaminos de Invocación.</div>
            <button class="btn-gold" type="button" id="buy-scrolls" ${gameState.data.gems >= 200 ? '' : 'disabled'}>200 Gemas</button>
          </div>
        </div>
      `);
      modalLayer.querySelector('#buy-gold')?.addEventListener('click', () => {
        gameState.data.gems -= 120;
        gameState.data.gold += 6000;
        gameState.addLog('[Tienda]', 'Compraste +6,000 Oro.');
        sfx.reward();
        toast('+6,000 Oro comprados', 'fire');
        openFeatureModal('tienda', { modalLayer, closeModal, toast, onOpenNinjaModal, onStartBattle });
      });
      modalLayer.querySelector('#buy-scrolls')?.addEventListener('click', () => {
        gameState.data.gems -= 200;
        gameState.data.scrolls += 3;
        gameState.addLog('[Tienda]', 'Compraste 3 Pergaminos.');
        sfx.reward();
        toast('+3 Pergaminos comprados', 'fire');
        openFeatureModal('tienda', { modalLayer, closeModal, toast, onOpenNinjaModal, onStartBattle });
      });
      break;
    }

    case 'mochila': {
      renderShell('Mochila Táctica', `
        <div class="feature-grid">
          <div class="feature-card"><div class="feature-card__title">Oro del Dojo</div><div class="feature-card__desc">Cantidad: <b>${formatNum(gameState.data.gold)}</b></div></div>
          <div class="feature-card"><div class="feature-card__title">Gemas Carmesí</div><div class="feature-card__desc">Cantidad: <b>${formatNum(gameState.data.gems)}</b></div></div>
          <div class="feature-card"><div class="feature-card__title">Pergaminos</div><div class="feature-card__desc">Cantidad: <b>${formatNum(gameState.data.scrolls)}</b></div></div>
        </div>
      `);
      break;
    }

    case 'dojo': {
      renderShell('Dojo de Entrenamiento', `
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-card__title">Práctica de Velocidad</div>
            <div class="feature-card__desc">Lleva tu escuadrón a la Arena para ensayar las 7 habilidades definitivas animadas.</div>
            <button class="btn-gold" type="button" id="dojo-fight">Entrar a Arena</button>
          </div>
          <div class="feature-card">
            <div class="feature-card__title">Escuadrón Activo</div>
            <div class="feature-card__desc">6 ninjas desplegados (2 Fuego, 2 Viento, 2 Rayo).</div>
          </div>
        </div>
      `);
      modalLayer.querySelector('#dojo-fight').addEventListener('click', () => {
        closeModal();
        onStartBattle();
      });
      break;
    }

    case 'mail': {
      gameState.data.mailRead = true;
      gameState.save();
      renderShell('Correo del Sistema', `
        <div class="feature-card">
          <div class="feature-card__title">Bienvenido a Shinobi Rising — MVP Web</div>
          <div class="feature-card__desc">Gracias por probar el prototipo horizontal 16:9 adaptable. Todas tus recompensas, niveles y progresos se guardan localmente en tu navegador (localStorage).</div>
        </div>
      `);
      break;
    }

    case 'settings': {
      renderShell('Ajustes', `
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-card__title">Audio Web Sintetizado</div>
            <div class="feature-card__desc">Estado actual: <b>${gameState.data.soundEnabled ? 'Activado' : 'Silenciado'}</b></div>
            <button class="btn-ghost" type="button" id="btn-toggle-audio">${gameState.data.soundEnabled ? 'Silenciar' : 'Activar Sonido'}</button>
          </div>
          <div class="feature-card">
            <div class="feature-card__title">Reiniciar Progreso Local</div>
            <div class="feature-card__desc">Restaura Oro, XP, niveles de los 6 ninjas y estado del Login 7 días.</div>
            <button class="btn-ghost" type="button" id="btn-reset-save">Reiniciar localStorage</button>
          </div>
        </div>
      `);
      modalLayer.querySelector('#btn-toggle-audio').addEventListener('click', () => {
        gameState.data.soundEnabled = !gameState.data.soundEnabled;
        sfx.setEnabled(gameState.data.soundEnabled);
        gameState.save();
        openFeatureModal('settings', { modalLayer, closeModal, toast, onOpenNinjaModal, onStartBattle });
      });
      modalLayer.querySelector('#btn-reset-save').addEventListener('click', () => {
        gameState.resetSave();
        toast('Progreso reiniciado');
        closeModal();
      });
      break;
    }
  }
}
