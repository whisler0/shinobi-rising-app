/**
 * ui/battle.js
 * =====================================================================
 * Arena de combate simulada por 3 oleadas (Wave 1/3 -> 3/3) y hasta 10 turnos.
 * Incluye las 7 animaciones dramáticas de habilidades definitivas (100% CSS/JS):
 *   1. vortex     — Vórtice oscuro / gravedad con ondas de choque
 *   2. blades     — Tormenta de cuchillas/plumas de viento
 *   3. dragon     — Aura carmesí / ráfaga de dragón de fuego
 *   4. eyecutin   — Cut-in de ojos con destello horizontal de rayo
 *   5. goldaura   — Aura gigante dorada de energía elemental
 *   6. flashline  — Destello / teletransporte en línea multi-hit
 *   7. meteors    — Dos meteoros incandescentes descendiendo
 * =====================================================================
 */

import { NINJAS_DATA, computeNinjaStats } from '../data/ninjas.js';
import { BATTLE_WAVES } from '../data/enemies.js';
import { gameState } from '../core/state.js';
import { sfx } from '../core/audio.js';
import { formatNum } from './lobby.js';

const HERO_SLOTS = [
  { x: 11, y: 74 },
  { x: 23, y: 67 },
  { x: 30, y: 84 },
  { x: 19, y: 89 },
  { x: 38, y: 74 },
  { x: 43, y: 90 },
];

/** Dispara el efecto visual de cualquiera de las 7 definitivas sobre un contenedor */
export function triggerUltimateFx(container, ultType, ninja, skillName) {
  if (!container) return;
  container.innerHTML = '';

  const strip = document.createElement('div');
  strip.className = 'ult-name-strip';
  strip.innerHTML = `
    <span class="ult-name-strip__caster">${ninja.name} · DEFINITIVA</span>
    <span class="ult-name-strip__skill">${skillName}</span>
  `;
  container.appendChild(strip);

  const fx = document.createElement('div');
  if (ultType === 'vortex') {
    fx.className = 'fx-vortex';
    fx.innerHTML = `
      <div class="fx-vortex__core"></div>
      <div class="fx-vortex__ring"></div>
      <div class="fx-vortex__ring" style="animation-delay:0.28s"></div>
    `;
  } else if (ultType === 'blades') {
    fx.className = 'fx-blades';
    const slashes = Array.from({ length: 8 }, (_, i) => {
      const top = 24 + (i % 5) * 12;
      const left = 48 + (i % 3) * 10;
      const rot = -32 + (i % 4) * 18;
      return `<div class="fx-blade-slash" style="top:${top}%;left:${left}%;--rot:${rot}deg;animation-delay:${i * 0.06}s"></div>`;
    }).join('');
    fx.innerHTML = slashes;
  } else if (ultType === 'dragon') {
    fx.className = 'fx-dragon';
    fx.innerHTML = `<div class="fx-dragon__wave"></div>`;
  } else if (ultType === 'eyecutin') {
    fx.className = 'fx-eyecutin';
    fx.innerHTML = `
      <div class="fx-eyecutin__band">
        <img class="fx-eyecutin__portrait" src="${ninja.portraitUrl}" alt="" />
        <div class="fx-eyecutin__streak"></div>
      </div>
    `;
  } else if (ultType === 'goldaura') {
    fx.className = 'fx-goldaura';
    fx.innerHTML = `<div class="fx-goldaura__pillar"></div>`;
  } else if (ultType === 'flashline') {
    fx.className = 'fx-flashline';
    fx.innerHTML = `
      <div class="fx-flashline__beam" style="top:38%;--ang:-8deg;animation-delay:0s"></div>
      <div class="fx-flashline__beam" style="top:54%;--ang:5deg;animation-delay:0.12s"></div>
      <div class="fx-flashline__beam" style="top:66%;--ang:-4deg;animation-delay:0.22s"></div>
    `;
  } else {
    // meteors (default fallback)
    fx.className = 'fx-meteors';
    fx.innerHTML = `
      <div class="fx-meteor fx-meteor--1"></div>
      <div class="fx-meteor fx-meteor--2"></div>
    `;
  }
  container.appendChild(fx);
}

export function startBattle({ battleLayer, toast }) {
  // Deduct stamina softly if available (never blocks demo completely)
  if (gameState.data.stamina >= 6) {
    gameState.data.stamina -= 6;
    gameState.save();
  }

  let speedMult = 1;
  let aborted = false;
  let finished = false;
  let waveIdx = 0;
  let turn = 1;

  // Build hero instances from current localStorage levels
  const heroes = NINJAS_DATA.map((ninja, idx) => {
    const lv = gameState.getNinjaLevel(ninja.id);
    const stats = computeNinjaStats(ninja, lv);
    return {
      ...ninja,
      level: lv,
      slot: idx,
      x: HERO_SLOTS[idx].x,
      y: HERO_SLOTS[idx].y,
      maxHp: stats.hp * 2,
      hp: stats.hp * 2,
      atk: stats.atk,
      spd: stats.spd,
      energy: idx === 0 || idx === 2 ? 100 : 50 + (idx % 3) * 18,
    };
  });

  const playerSpeed = Math.round(gameState.getTotalPower() * 0.92 + 12450);
  let enemies = [];

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms / speedMult));

  const spawnWave = (idx) => {
    const w = BATTLE_WAVES[idx];
    enemies = w.enemies.map((e) => ({
      ...e,
      maxHp: e.hp,
      hp: e.hp,
    }));
  };

  const renderBase = () => {
    const w = BATTLE_WAVES[waveIdx];
    battleLayer.hidden = false;
    battleLayer.innerHTML = `
      <div class="battle-bg" aria-hidden="true"></div>
      <header class="battle-hud">
        <div class="battle-side-hud">
          <img class="bh-avatar" src="assets/img/avatar.jpg" alt="${gameState.data.playerName}" />
          <div class="bh-info">
            <div class="bh-name-row">
              <span class="bh-name">${gameState.data.playerName}</span>
              <span class="bh-speed">Speed: ${playerSpeed}</span>
            </div>
            <div class="bh-bar"><div class="bh-bar__fill bh-bar__fill--player" id="b-player-hp" style="width:100%"></div></div>
          </div>
        </div>

        <div class="battle-center-hud">
          <div class="bc-wave" id="b-wave">Wave ${waveIdx + 1}/3</div>
          <div class="bc-turn" id="b-turn">Turno ${turn}/10</div>
        </div>

        <div class="battle-side-hud battle-side-hud--enemy">
          <img class="bh-avatar" id="b-boss-avatar" src="${w.bossAvatar}" alt="${w.bossName}" />
          <div class="bh-info">
            <div class="bh-name-row">
              <span class="bh-name" id="b-boss-name">${w.bossName}</span>
              <span class="bh-speed" id="b-boss-speed">Speed: ${w.speed}</span>
            </div>
            <div class="bh-bar"><div class="bh-bar__fill bh-bar__fill--enemy" id="b-enemy-hp" style="width:100%"></div></div>
          </div>
        </div>
      </header>

      <div class="battle-controls">
        <button class="bctrl-btn" type="button" id="btn-speed">x1</button>
        <button class="bctrl-btn" type="button" id="btn-skip">Saltar</button>
      </div>

      <div class="battle-arena" id="battle-arena"></div>
      <div class="combat-fx-layer" id="combat-fx-layer"></div>
      <div class="ult-fx-layer" id="battle-ult-layer"></div>
      <div class="battle-deck" id="battle-deck"></div>
    `;

    battleLayer.querySelector('#btn-speed').addEventListener('click', (e) => {
      speedMult = speedMult === 1 ? 2 : 1;
      e.currentTarget.textContent = `x${speedMult}`;
      e.currentTarget.classList.toggle('is-active', speedMult === 2);
      sfx.click();
    });

    battleLayer.querySelector('#btn-skip').addEventListener('click', () => {
      sfx.click();
      aborted = true;
      showVictory(true);
    });
  };

  const syncUnitsAndHud = (actingHeroId = null) => {
    const w = BATTLE_WAVES[waveIdx];
    const waveEl = battleLayer.querySelector('#b-wave');
    const turnEl = battleLayer.querySelector('#b-turn');
    if (waveEl) waveEl.textContent = `Wave ${waveIdx + 1}/3`;
    if (turnEl) turnEl.textContent = `${Math.min(turn, 10)}/10`;

    const bName = battleLayer.querySelector('#b-boss-name');
    const bSpd = battleLayer.querySelector('#b-boss-speed');
    const bAva = battleLayer.querySelector('#b-boss-avatar');
    if (bName) bName.textContent = w.bossName;
    if (bSpd) bSpd.textContent = `Speed: ${w.speed}`;
    if (bAva) bAva.src = w.bossAvatar;

    const pCur = heroes.reduce((a, h) => a + Math.max(0, h.hp), 0);
    const pMax = heroes.reduce((a, h) => a + h.maxHp, 0);
    const eCur = enemies.reduce((a, e) => a + Math.max(0, e.hp), 0);
    const eMax = enemies.reduce((a, e) => a + e.maxHp, 0);
    const pBar = battleLayer.querySelector('#b-player-hp');
    const eBar = battleLayer.querySelector('#b-enemy-hp');
    if (pBar) pBar.style.width = `${Math.max(0, Math.round((pCur / pMax) * 100))}%`;
    if (eBar) eBar.style.width = `${Math.max(0, Math.round((eCur / eMax) * 100))}%`;

    const arena = battleLayer.querySelector('#battle-arena');
    if (arena) {
      arena.innerHTML = [
        ...heroes.map((h) => `
          <div class="battle-unit battle-unit--hero ${h.hp <= 0 ? 'is-dead' : ''} ${actingHeroId === h.id ? 'is-attacking' : ''}"
               data-unit="${h.id}"
               style="left:${h.x}%;top:${h.y}%;z-index:${Math.round(h.y)};">
            <div class="battle-unit__hp"><div class="battle-unit__hp-fill" style="width:${Math.max(0, (h.hp / h.maxHp) * 100)}%"></div></div>
            <img class="battle-unit__sprite" src="${h.spriteUrl}" alt="${h.name}" />
            <div class="battle-unit__shadow"></div>
          </div>
        `),
        ...enemies.map((e) => `
          <div class="battle-unit battle-unit--enemy ${e.isBoss ? 'battle-unit--boss' : ''} ${e.hp <= 0 ? 'is-dead' : ''}"
               data-unit="${e.id}"
               style="left:${e.x}%;top:${e.y}%;z-index:${Math.round(e.y)};">
            <div class="battle-unit__hp"><div class="battle-unit__hp-fill" style="width:${Math.max(0, (e.hp / e.maxHp) * 100)}%"></div></div>
            <img class="battle-unit__sprite" src="${e.spriteUrl}" alt="${e.name}" />
            <div class="battle-unit__shadow"></div>
          </div>
        `),
      ].join('');
    }

    const deck = battleLayer.querySelector('#battle-deck');
    if (deck) {
      deck.innerHTML = heroes.map((h) => {
        const ready = h.energy >= 100 && h.hp > 0;
        return `
          <div class="battle-card ${ready ? 'is-ult-ready' : ''} ${actingHeroId === h.id ? 'is-acting' : ''} ${h.hp <= 0 ? 'is-dead' : ''}">
            <div class="battle-card__media">
              <img class="battle-card__img ${h.isSvg ? 'battle-card__img--svg' : ''}" src="${h.portraitUrl}" alt="${h.name}" />
              <span class="battle-card__ult-tag">ULT</span>
            </div>
            <div class="battle-card__bars">
              <div class="mini-bar"><div class="mini-bar__fill--hp" style="width:${Math.max(0, (h.hp / h.maxHp) * 100)}%"></div></div>
              <div class="mini-bar"><div class="mini-bar__fill--en" style="width:${Math.min(100, h.energy)}%"></div></div>
            </div>
          </div>
        `;
      }).join('');
    }
  };

  const spawnFloatNum = (xPct, yPct, text, kind = 'dmg') => {
    const fx = battleLayer.querySelector('#combat-fx-layer');
    if (!fx) return;
    const el = document.createElement('div');
    el.className = `float-num float-num--${kind}`;
    el.style.left = `${xPct + (Math.random() * 5 - 2.5)}%`;
    el.style.top = `${yPct - 10 + (Math.random() * 6 - 3)}%`;
    el.textContent = text;
    fx.appendChild(el);
    window.setTimeout(() => el.remove(), 1100);
  };

  const showComboAndTotal = (hits, totalDisplayDmg, isCrit = true) => {
    const fx = battleLayer.querySelector('#combat-fx-layer');
    if (!fx) return;
    const combo = document.createElement('div');
    combo.className = 'combo-badge';
    combo.innerHTML = `
      <span class="combo-badge__count">${hits} Hit!</span>
      ${isCrit ? '<span class="combo-badge__crit">CRIT</span>' : ''}
    `;
    fx.appendChild(combo);
    window.setTimeout(() => combo.remove(), 1100);

    const banner = document.createElement('div');
    banner.className = 'total-dmg-banner';
    banner.innerHTML = `
      <span class="total-dmg-banner__label">TOTAL DMG</span>
      <span class="total-dmg-banner__val">${totalDisplayDmg.toLocaleString('en-US')}</span>
    `;
    fx.appendChild(banner);
    window.setTimeout(() => banner.remove(), 1600);
  };

  const shakeArena = () => {
    battleLayer.classList.remove('is-shaking');
    void battleLayer.offsetWidth;
    battleLayer.classList.add('is-shaking');
  };

  const showVictory = (skipped = false) => {
    if (finished) return;
    finished = true;

    const goldReward = 4200 + gameState.data.playerLevel * 120;
    const xpReward = 260;
    gameState.data.gold += goldReward;
    gameState.data.battlesWon += 1;
    gameState.addXp(xpReward);
    gameState.addLog('[Victoria]', `3/3 oleadas superadas: +${formatNum(goldReward)} Oro y +${xpReward} XP.`);
    sfx.victory();

    const overlay = document.createElement('div');
    overlay.className = 'victory-overlay';
    overlay.innerHTML = `
      <div class="victory-card">
        <div class="victory-title">¡VICTORIA!</div>
        <div class="victory-sub">${skipped ? 'Batalla resuelta rápidamente (3/3 Oleadas).' : 'Has derrotado al Shogun Obsidiana y sus huestes.'}</div>
        <div class="victory-rewards">
          <span class="reward-pill">+${formatNum(goldReward)} Oro</span>
          <span class="reward-pill">+${xpReward} XP</span>
          <span class="reward-pill">Victorias: ${gameState.data.battlesWon}</span>
        </div>
        <div class="victory-actions">
          <button class="btn-ghost" type="button" id="vic-replay">Volver a Pelear</button>
          <button class="btn-gold" type="button" id="vic-lobby">Volver al Lobby</button>
        </div>
      </div>
    `;
    battleLayer.appendChild(overlay);

    overlay.querySelector('#vic-lobby').addEventListener('click', () => {
      sfx.click();
      battleLayer.hidden = true;
      battleLayer.innerHTML = '';
      toast(`+${formatNum(goldReward)} Oro · +${xpReward} XP`, 'fire');
    });

    overlay.querySelector('#vic-replay').addEventListener('click', () => {
      sfx.click();
      startBattle({ battleLayer, toast });
    });
  };

  // Run automated cinematic 3-wave simulation
  const runSimulation = async () => {
    spawnWave(0);
    renderBase();
    syncUnitsAndHud();
    await sleep(650);

    let ultCounter = 0;

    while (!aborted && waveIdx < BATTLE_WAVES.length) {
      const aliveEnemies = enemies.filter((e) => e.hp > 0);
      if (aliveEnemies.length === 0) {
        waveIdx += 1;
        if (waveIdx >= BATTLE_WAVES.length) break;
        spawnWave(waveIdx);
        syncUnitsAndHud();
        toast(`Wave ${waveIdx + 1}/3`);
        await sleep(750);
        continue;
      }

      // Hero turn
      const hero = heroes[turn % heroes.length];
      if (hero.hp > 0) {
        syncUnitsAndHud(hero.id);

        if (hero.energy >= 100) {
          hero.energy = 20;
          ultCounter += 1;
          // Showcase the 7th signature Gold Aura on the 4th ult in Wave 3 or alternate
          const useGoldAura = ultCounter === 4 || (waveIdx === 2 && hero.id === 'kaelen');
          const ultType = useGoldAura ? 'goldaura' : hero.ultimate.type;
          const ultName = useGoldAura ? 'Aura Gigante Dorada' : hero.ultimate.name;

          sfx.ult();
          const ultLayer = battleLayer.querySelector('#battle-ult-layer');
          triggerUltimateFx(ultLayer, ultType, hero, ultName);
          shakeArena();
          await sleep(580);

          const rawDamage = Math.round(hero.atk * hero.ultimate.powerMult * 2.1);
          let visualTotal = 0;
          enemies.forEach((e) => {
            if (e.hp <= 0) return;
            const dmg = Math.round(rawDamage * (0.9 + Math.random() * 0.25));
            e.hp = Math.max(0, e.hp - dmg);
            visualTotal += dmg * 184; // Dramatic RPG mobile scale display
            spawnFloatNum(e.x, e.y, `-${formatNum(dmg)}`, 'crit');
          });
          showComboAndTotal(hero.ultimate.hits, Math.max(visualTotal, 1482910), true);
          syncUnitsAndHud(hero.id);
          await sleep(1050);
        } else {
          hero.energy = Math.min(100, hero.energy + 38);
          const target = aliveEnemies[0];
          const isCrit = Math.random() < 0.45;
          const dmg = Math.round(hero.atk * (isCrit ? 2.4 : 1.55));
          target.hp = Math.max(0, target.hp - dmg);
          sfx.hit();
          const tNode = battleLayer.querySelector(`[data-unit="${target.id}"]`);
          if (tNode) tNode.classList.add('is-hit');
          spawnFloatNum(target.x, target.y, `-${formatNum(dmg)}`, isCrit ? 'crit' : 'dmg');
          if (hero.basicSkill.heals) {
            const healAmt = Math.round(hero.atk * 1.1);
            hero.hp = Math.min(hero.maxHp, hero.hp + healAmt);
            spawnFloatNum(hero.x, hero.y, `+${formatNum(healAmt)}`, 'heal');
          }
          syncUnitsAndHud(hero.id);
          await sleep(560);
        }
      }

      // Enemy counter-attack occasionally
      const remEnemies = enemies.filter((e) => e.hp > 0);
      if (remEnemies.length > 0 && turn % 2 === 0 && !aborted) {
        const attacker = remEnemies[0];
        const victim = heroes[Math.floor(Math.random() * heroes.length)];
        const edmg = Math.round(attacker.atk * 0.65);
        victim.hp = Math.max(Math.round(victim.maxHp * 0.18), victim.hp - edmg);
        const aNode = battleLayer.querySelector(`[data-unit="${attacker.id}"]`);
        if (aNode) aNode.classList.add('is-attacking');
        spawnFloatNum(victim.x, victim.y, `-${formatNum(edmg)}`, 'dmg');
        syncUnitsAndHud();
        await sleep(480);
      }

      turn += 1;
      if (turn > 10) {
        // Resolve remaining wave cleanly so showcase stays snappy
        if (waveIdx < BATTLE_WAVES.length - 1) {
          turn = 1;
          waveIdx += 1;
          spawnWave(waveIdx);
          syncUnitsAndHud();
          await sleep(600);
        } else {
          break;
        }
      }
    }

    if (!aborted) {
      showVictory(false);
    }
  };

  runSimulation();
}
