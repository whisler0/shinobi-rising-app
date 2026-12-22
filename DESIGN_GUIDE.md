# DESIGN GUIDE — Shinobi Rising

Guía oficial de identidad visual, reglas de adaptación 16:9 y arquitectura de pantallas para mantener consistencia en futuras actualizaciones.

## 1. Paleta de Colores Oficial

| Token | Nombre | Hex | Uso principal |
| --- | --- | --- | --- |
| `--bg-void` | Negro Vacío | `#16191E` | Barras letterbox en vertical/PC y fondo base |
| `--bg-slate` | Gris Táctico Oscuro | `#23272E` | Fondo principal del juego y paneles oscuros |
| `--fire-orange` | Naranja Fuego | `#E85D04` | Energía, botones principales, acentos de Fuego y brillos |
| `--ui-gold` | Dorado UI | `#D4A338` | Marcos metálicos, tarjetas de escuadrón, insignias de nivel |
| `--banner-cream` | Crema Estandarte | `#F6E9C9` | Banner curvo izquierdo del modal Login 7 Días |
| `--el-wind` | Turquesa Viento | `#38C9B8` | Plataformas, indicadores y VFX de elemento Viento |
| `--el-lightning` | Amarillo Rayo | `#F5C542` | Plataformas, indicadores y VFX de elemento Rayo |
| `--hp-green` | Verde Vida | `#4ADE80` | Barras de HP y números flotantes de curación |
| `--dmg-red` | Rojo Daño | `#FF4D4F` | Barras enemigas y números de daño recibido |
| `--crit-yellow` | Amarillo Crítico | `#FFE45E` | Avisos `CRIT`, combos `Hit!` y banner `TOTAL DMG` |

## 2. Tipografía

- **Display / Títulos / Números de impacto:** `Chakra Petch` (weights `600`, `700`) — geométrica, táctica y estilo RPG anime moderno.
- **Interfaz / Lectura:** `Rajdhani` (weights `500`, `600`, `700`) — alta legibilidad en pantallas compactas horizontales.

## 3. Reglas Visuales Estrictas (Do / Don't)

**DO:**
- Mantener línea anime 2D limpia con sombreado cel-shaded e iluminación dramática.
- Usar vestimenta táctica shinobi y bandas metálicas con **emblemas geométricos 100% originales** (doble triángulo, ala-diamante, pentágono con rayo, cruz solar, rombo en círculo, brújula de 4 puntas).
- Respetar el contraste oscuro (`#23272E`) con destellos puntuales en naranja (`#E85D04`) y dorado (`#D4A338`).
- Escalar toda la interfaz proporcionalmente con `container-type: inline-size`, `cqw`, `%` y `clamp()`.

**DON'T:**
- Prohibido usar símbolos, nombres, rostros o rasgos de franquicias existentes (Konoha, Naruto, etc.).
- No mezclar fotorrealismo ni 3D genérico con el estilo 2D anime.
- No reorganizar el juego a diseño vertical: siempre permanece en proporción horizontal `16:9`.

## 4. Comportamiento de Pantalla Horizontal (16:9)

1. **`orientation: landscape` (celular horizontal):** El contenedor `.game-stage` se expande a `100vw × 100dvh` con `env(safe-area-inset-*)`, sin scroll.
2. **`orientation: portrait` (celular vertical) o PC:** El contenedor mantiene `aspect-ratio: 16 / 9`, centrado sobre un fondo `#16191E` / `#23272E` con botón discreto **Pantalla completa / Girar** (`requestFullscreen()` + `screen.orientation.lock('landscape')`).

## 5. Estructura de Pantallas

### A. Home / Lobby
- **HUD Superior:** Avatar cuadrado redondeado, nombre, nivel, poder total, barra de XP, recursos (Energía, Oro, Gemas, Pergaminos) y botones Correo, Ajustes y Sonido.
- **Accesos Laterales:** Izquierda (*Login 7 días*, *Eventos*, *Mejora de Poder*); Derecha (*Amigos*, *Ranking*, *Clan*).
- **Escenario Central:** 6 ninjas en formación sobre círculos de energía elemental, etiquetas de nombre/nivel/estrellas, partículas de brasas animadas y tarjeta rápida al tocar un personaje.
- **Mini Panel Sistema:** Esquina inferior izquierda con avisos recientes.
- **Barra Inferior:** Fila fija con **exactamente 6 tarjetas compactas** de escuadrón + barra de navegación (*Ninjas*, *Mochila*, *Invocar*, *Tienda*, *Misiones*, **BATALLA**, *Dojo*, *Aventura*).

### B. Modal Panorámico de Login 7 Días
- **Columna Izquierda:** Estandarte crema y dorado (`#D4A338`) con retrato grande, insignia `LOGIN 1st DAY` .. `LOGIN 7th DAY` y texto vertical decorativo.
- **Área Derecha:** Vista previa animada de combate mostrando la habilidad definitiva del día, selector de días 1–7 y botón de reclamo persistente.

### C. Arena de Batalla Simulada (`Wave 1/3` → `3/3`)
- **HUD Superior:** Jugador + `Speed` + HP global | Contador `Wave X/3` y turno `X/10` | Jefe enemigo + `Speed` + botones `x1 / x2` y **Saltar**.
- **7 Animaciones de Ultimate Cut-In:**
  1. `vortex` — Vórtice oscuro / gravedad con ondas de choque (Kuroha, Día 5).
  2. `blades` — Tormenta de cuchillas/plumas de viento (Soraia, Día 2).
  3. `dragon` — Aura carmesí / ráfaga de dragón de fuego (Kaelen, Día 1).
  4. `eyecutin` — Cut-in de ojos con destello horizontal de rayo (Tetsuro, Día 3).
  5. `goldaura` — Aura gigante dorada de energía elemental (Ascensión, Día 7).
  6. `flashline` — Destello / teletransporte en línea multi-hit (Haruki, Día 6).
  7. `meteors` — Dos meteoros incandescentes descendiendo (Akane, Día 4).
- **Feedback:** `7 Hit!` / `11 Hit!`, `CRIT`, curación verde, daño rojo, banner brillante `TOTAL DMG`.
- **Fila Inferior:** Exactamente 6 tarjetas cuadradas compactas con aura/borde dorado brillante al tener la definitiva lista.
