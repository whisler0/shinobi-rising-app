/**
 * main.js
 * =====================================================================
 * Punto de entrada de Shinobi Rising.
 * Conecta Lobby, Modales, Login 7 Días, Batalla, Fullscreen/Rotate y Audio.
 * =====================================================================
 */

import { gameState } from './core/state.js';
import { hydrateIcons, getIcon } from './core/icons.js';
import { sfx } from './core/audio.js';
import { initEmberParticles } from './ui/particles.js';
import { renderLobby } from './ui/lobby.js';
import { openNinjaModal } from './ui/ninjaModal.js';
import { openLogin7Modal } from './ui/login7Modal.js';
import { openFeatureModal } from './ui/featureModals.js';
import { startBattle } from './ui/battle.js';

const modalLayer = document.getElementById('modal-layer');
const battleLayer = document.getElementById('battle-layer');
const toastContainer = document.getElementById('toast-container');

function toast(msg, variant = '') {
  if (!toastContainer) return;
  const el = document.createElement('div');
  el.className = `toast ${variant ? `toast--${variant}` : ''}`;
  el.textContent = msg;
  toastContainer.appendChild(el);
  window.setTimeout(() => el.remove(), 2350);
}

function closeModal() {
  modalLayer.hidden = true;
  modalLayer.innerHTML = '';
}

function openNinja(id) {
  openNinjaModal(id, { modalLayer, closeModal, toast });
}

function beginBattle() {
  sfx.ult();
  startBattle({ battleLayer, toast });
}

function openFeature(key) {
  sfx.click();
  openFeatureModal(key, {
    modalLayer,
    closeModal,
    toast,
    onOpenNinjaModal: openNinja,
    onStartBattle: beginBattle,
  });
}

function updateSoundIcon() {
  const holder = document.getElementById('sound-icon');
  if (!holder) return;
  holder.innerHTML = getIcon(gameState.data.soundEnabled ? 'sound-on' : 'sound-off');
}

function setupFullscreenRotate() {
  const btn = document.getElementById('btn-fullscreen-rotate');
  const icon = document.getElementById('fs-icon');
  if (!btn || !icon) return;

  const syncIcon = () => {
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    icon.innerHTML = getIcon(isFs ? 'exitfs' : 'fullscreen');
  };
  syncIcon();

  btn.addEventListener('click', async () => {
    sfx.click();
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    try {
      if (!isFs) {
        const root = document.documentElement;
        if (root.requestFullscreen) {
          await root.requestFullscreen();
        } else if (root.webkitRequestFullscreen) {
          await root.webkitRequestFullscreen();
        }
        if (screen.orientation && screen.orientation.lock) {
          await screen.orientation.lock('landscape').catch(() => {});
        }
        toast('Modo horizontal activo');
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        }
      }
    } catch {
      toast('Gira tu dispositivo para pantalla completa horizontal');
    }
    syncIcon();
  });

  document.addEventListener('fullscreenchange', syncIcon);
}

// Bootstrap
hydrateIcons(document);
sfx.setEnabled(gameState.data.soundEnabled);
updateSoundIcon();
initEmberParticles(document.getElementById('lobby-particles'));
setupFullscreenRotate();

// Render & subscribe to localStorage state changes
const refresh = () => {
  updateSoundIcon();
  renderLobby({ onOpenNinjaModal: openNinja });
};
gameState.subscribe(refresh);
refresh();

// Close modal when clicking backdrop
modalLayer.addEventListener('click', (e) => {
  if (e.target === modalLayer) {
    sfx.click();
    closeModal();
  }
});

// Top HUD buttons
document.getElementById('btn-mail')?.addEventListener('click', () => openFeature('mail'));
document.getElementById('btn-settings')?.addEventListener('click', () => openFeature('settings'));
document.getElementById('btn-sound')?.addEventListener('click', () => {
  gameState.data.soundEnabled = !gameState.data.soundEnabled;
  sfx.setEnabled(gameState.data.soundEnabled);
  gameState.save();
  toast(gameState.data.soundEnabled ? 'Sonido activado' : 'Sonido silenciado');
});
document.getElementById('hud-profile')?.addEventListener('click', () => openFeature('ninjas'));

document.querySelector('[data-action="refill-stamina"]')?.addEventListener('click', () => {
  gameState.data.stamina = gameState.data.staminaMax;
  gameState.addLog('[Energía]', 'Stamina restaurada al máximo.');
  sfx.reward();
  toast('Energía restaurada al máximo');
});

// Login 7 Days Modal
document.getElementById('btn-login7')?.addEventListener('click', () => {
  sfx.click();
  openLogin7Modal({ modalLayer, closeModal, toast });
});

// Battle & Adventure triggers
document.getElementById('btn-battle')?.addEventListener('click', beginBattle);
document.getElementById('btn-adventure')?.addEventListener('click', beginBattle);

// All generic [data-modal] buttons (side rails & bottom nav)
document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openFeature(btn.getAttribute('data-modal'));
  });
});

// Keyboard Escape closes modal
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalLayer.hidden) {
    closeModal();
  }
});
