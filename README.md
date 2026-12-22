# Shinobi Rising — Prototipo Web RPG 2D

Prototipo web interactivo de videojuegos RPG móvil estilo anime ninja 2D, diseñado **siempre en disposición horizontal (16:9)** con adaptación automática para celulares y PC, **sin dependencias externas ni frameworks pesados** (HTML5, CSS3 con `cqw` / `clamp()` y JavaScript ES Modules).

## Características del MVP

- **Pantalla Horizontal 16:9 Adaptable:**
  - En celular horizontal (`orientation: landscape`): ocupa `100vw × 100dvh` respetando `env(safe-area-inset-*)`, sin scroll.
  - En celular vertical (`orientation: portrait`) o PC: se mantiene en `aspect-ratio: 16/9`, centrado con fondo oscuro `#16191E` / `#23272E` arriba y abajo.
  - Botón discreto **"Pantalla completa / Girar"** (`requestFullscreen()` + `screen.orientation.lock('landscape')`).
- **Lobby Principal:** HUD de perfil/poder/XP/recursos, accesos laterales, escenario central con **6 ninjas originales** sobre plataformas elementales (Fuego, Viento y Rayo), mini panel de sistema, barra inferior y fila fija de **6 tarjetas de escuadrón**.
- **Modal de Login 7 Días:** Banner panorámico crema y dorado (`#D4A338`) con insignia `LOGIN 1st DAY` .. `LOGIN 7th DAY`, vista previa animada de combate para las 7 habilidades definitivas y reclamo guardado en `localStorage`.
- **Batalla Simulada por Oleadas (`Wave 1/3` → `3/3`):** Arena lateral 2D con contador de turnos (`1/10`), velocidad `x1 / x2`, botón **Saltar**, **7 animaciones dramáticas de Ultimate Cut-In**, feedback de `Hit!`, `CRIT`, curación, daño, banner `TOTAL DMG`, tarjetas inferiores con aura dorada de definitiva lista y recompensas reales (Oro y XP).
- **Audio sintetizado (Web Audio API):** Efectos ligeros sin archivos MP3 externos, con botón de silencio.
- **Persistencia local:** Oro, Gemas, Pergaminos, Stamina, XP, niveles de los 6 ninjas y estado del Login 7 días en `localStorage`.

## Estructura del Proyecto

```text
shinobi-rising-app/
├── .github/workflows/deploy-pages.yml   # Despliegue automático en GitHub Pages
├── assets/img/
│   ├── lobby-bg.jpg, battle-bg.jpg, avatar.jpg, icon-512.jpg
│   ├── ninjas/                          # Sprites PNG y SVG estilizados (reemplazables)
│   └── enemies/                         # Enemigos SVG por oleada
├── css/                                 # tokens, layout, lobby, modals, battle
├── js/
│   ├── data/ninjas.js                   # Módulo editable de los 6 ninjas
│   ├── data/login7days.js               # Recompensas y showcase 7 días
│   ├── data/enemies.js                  # Oleadas enemigas
│   ├── core/                            # state (localStorage), audio, icons
│   ├── ui/                              # particles, lobby, ninjaModal, login7Modal, featureModals, battle
│   └── main.js                          # Bootstrap principal
├── index.html
├── manifest.json
├── DESIGN_GUIDE.md
└── ESTADO.md
```

## Cómo Personalizar los 6 Ninjas

Edita [`js/data/ninjas.js`](js/data/ninjas.js) para cambiar:
- `name`, `title`, `role`, `element` (`fire` | `wind` | `lightning`), `stars`.
- `baseStats`, `growth`, `basicSkill`, `ultimate`.
- `spriteUrl`, `portraitUrl` e `isSvg` (`false` al colocar sprites PNG finales).

## Probar Localmente

Debido al uso de ES Modules, abre el proyecto mediante cualquier servidor estático:

```bash
python3 -m http.server 8080
```

Luego visita `http://localhost:8080`.
