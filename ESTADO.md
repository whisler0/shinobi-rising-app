# ESTADO DEL PROYECTO — Shinobi Rising

## Fase 1: MVP Web Interactivo (Completado)

- [x] Repositorio `whisler0/shinobi-rising-app` creado con rama `feature/mvp-web` y PR hacia `main`.
- [x] Sistema de diseño oficial documentado en `DESIGN_GUIDE.md` (`#23272E`, `#E85D04`, `#D4A338`).
- [x] Disposición horizontal **16:9 adaptable**:
  - `landscape`: `100vw × 100dvh` con `safe-area-inset-*`.
  - `portrait` / PC: `aspect-ratio: 16/9` centrado con fondo `#16191E` / `#23272E`.
  - Botón discreto **Pantalla completa / Girar** (`requestFullscreen()` + `screen.orientation.lock('landscape')`).
- [x] Fondos 2D anime originales (`lobby-bg.jpg`, `battle-bg.jpg`) e icono/avatar original (`avatar.jpg`, `icon-512.jpg`).
- [x] Escuadrón de **6 ninjas 100% originales**:
  - Sprites PNG transparentes con emblemas geométricos originales: **Kaelen** (Fuego), **Soraia** (Viento) y **Tetsuro** (Rayo — emblema de rayo geométrico propio).
  - Ilustraciones SVG cel-shaded estilizadas listas para reemplazo PNG: **Akane** (Fuego), **Kuroha** (Viento) y **Haruki** (Rayo).
- [x] **Lobby completo:** HUD superior, accesos laterales, escenario central con partículas y plataformas elementales, info rápida, mini log del sistema, barra inferior y exactamente 6 tarjetas de escuadrón.
- [x] **Modal de detalles de ninja** con atributos (HP, ATK, DEF, VEL), habilidades y botón funcional para **Subir de Nivel** usando Oro.
- [x] **Modal panorámico de Login 7 Días** con banner crema/dorado, título vertical, vista previa animada de las 7 definitivas y reclamo persistente.
- [x] **Batalla simulada por oleadas (`Wave 1/3` → `3/3`)** con **7 animaciones de Ultimate Cut-In**, `Hit!`, `CRIT`, curación, daño flotante, banner `TOTAL DMG`, `x1 / x2`, **Saltar**, aura dorada de definitiva lista y recompensas de Oro/XP.
- [x] Persistencia automática en `localStorage` y audio ligero sintetizado con Web Audio API.
- [x] Workflow de GitHub Actions (`.github/workflows/deploy-pages.yml`) listo para despliegue automático en GitHub Pages.

## Próximos Pasos — Fase 2 (Sprites Finales y Empaquetado APK)

1. **Sprites PNG finales (arte unificado):**
   - Sustituir `akane.svg`, `kuroha.svg` y `haruki.svg` por sprites PNG transparentes de alta resolución (mismo estilo cel-shaded que Kaelen, Soraia y Tetsuro).
   - Sustituir los enemigos SVG (`ronin.svg`, `sentinel.svg`, `boss-shogun.svg`) por ilustraciones finales y animaciones idle/ataque (sprite sheets o Spine/Lottie).
   - Actualizar `spriteUrl`, `portraitUrl` e `isSvg: false` en `js/data/ninjas.js`.
2. **Audio y Pulido de Combate:**
   - Añadir música ambiental looping y efectos WAV/OGG opcionales (con control independiente de BGM y SFX).
   - Permitir al jugador activar las definitivas manualmente tocando las tarjetas iluminadas en dorado durante la batalla.
3. **Sistemas Sociales y Progresión:**
   - Conectar backend ligero (Supabase / Firebase) para Amigos, Ranking real, Clan y guardado en la nube.
   - Expandir Tienda, Invocación gacha con animación de pergamino y capítulos de Aventura.
4. **Empaquetado Android APK (Capacitor):**
   - Inicializar Capacitor (`npx @capacitor/cli init` + `npm i @capacitor/core @capacitor/android`).
   - Configurar `screenOrientation="sensorLandscape"` en `AndroidManifest.xml`, splash screen e iconos adaptativos desde `assets/img/icon-512.jpg`.
   - Compilar APK debug/release con Android Studio o Gradle (`./gradlew assembleDebug`).
