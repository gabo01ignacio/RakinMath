# Historia, Geografía y Ciencias Sociales — Módulo 3° a 8° Básico

Módulo independiente construido dentro de RakinMath (`v2/`) para reutilizar el sistema visual, la sesión, el progreso y las estadísticas del módulo de Matemáticas. No requiere build ni dependencias nuevas.

## Rutas

- `v2/Historia/index.html` — hub por curso (3° a 8°), progreso, estrellas y referencias pendientes.
- `v2/Historia/tema.html?tema=3-1` — página de un tema.
- `v2/Historia/tema.html?tema=3-1&j=j1` — acceso directo a una actividad (`aprende`, `j1`, `j2`, `j3`, `j4`, `preguntas`, `logro`).

## Archivos

| Archivo | Contenido |
|---|---|
| `historia-data.js` | 35 temas, fichas, actividades y metadatos de referencia. |
| `historia-questions.js` | Banco de 380 preguntas (38 temas) con respuesta, distractores y explicación. |
| `historia-engine.js` | Motor de progreso, vidas, estrellas, juegos, preguntas y renderizado. |
| `historia.css` | Sistema visual del módulo sobre `../Juegos/apple-design.css`. |
| `index.html` | Hub por curso con progreso y avisos. |
| `tema.html` | Página SPA del tema (Aprende + J1–J4 + Preguntas + Logro). |

## Estructura de un tema

```js
themes['3-1'] = {
  id: '3-1',
  grade: '3ro',                 // 3ro, 4to, 5to, 6to, 7to, 8to
  title: 'Grecia',
  oa: 'OA 3, 4, 5',
  icon: '🏺',
  color: 'blue',
  learn: [                       // fichas de Aprende
    { icon: '🏙️', text: '...' }
  ],
  j1: {
    kind: 'pairs',               // pairs | map | perspectives
    items: [{ term: '...', def: '...' }]
  },
  j2: { items: ['primero', 'segundo', 'tercero'] },
  j3: {
    categories: [{ name: '...', icon: '...', cards: ['...'] }]
  },
  j4: {
    scenario: '...',
    indicators: ['Uno', 'Dos', 'Tres'],
    turns: [{
      prompt: '...',
      options: { O: '...', P: '...', R: '...' },
      porque: '...'
    }]
  },
  logro: 'Mensaje final'
};
```

Cuando una actividad depende de un archivo o juego que **no está en el repositorio**, se usa:

```js
j4: {
  pending: {
    ref: 'juego 5.6 «Rumbo al parlamento»',
    note: 'Explicación visible para el docente y el estudiante.'
  }
}
```

La actividad se muestra como *Contenido pendiente*, no se inventan turnos, tarjetas ni decisiones, y el resto del tema sigue disponible. Las adaptaciones construidas solo con datos del mismo tema se marcan con `adaptedFrom` y se muestran con un aviso en la interfaz.

## Reglas de juego implementadas

### Aprende
- Fichas del tema, numeradas.
- Si el estudiante comete un error en J1, J2 o J3, se abre automáticamente un modal con **todas las fichas** para repasar.

### J1 — Parejas, mapa o miradas
- **Parejas:** dos columnas desordenadas; se selecciona un concepto y su definición. Un acierto queda fijo; un error descuenta vida y abre el repaso.
- **Mapa:** se selecciona un elemento y se toca el pin correspondiente en un esquema. Los pines se revelan al acertar.
- **Miradas (6-5):** dos grupos de interpretaciones, sin ganador. No evalúa la opinión del estudiante.

### J2 — Ordena
- La secuencia escrita en el contenido es la correcta.
- Se muestra desordenada y se puede reordenar con flechas o intercambiando tarjetas.
- «Comprobar orden» marca las filas correctas; un error descuenta vida y abre el repaso.

### J3 — Clasifica
- Se selecciona una tarjeta y luego la categoría correcta.
- Cada categoría lista solo sus tarjetas correctas.
- Un error descuenta vida y abre el repaso.

### J4 — Decide
- Exactamente **3 turnos** y **3 indicadores** que parten en **50**.
- El turno 1 mueve principalmente el indicador 1, el turno 2 el 2 y el turno 3 el 3.
- Opciones: **O = +20**, **P = +5**, **R = −20**.
- Las opciones se desordenan en pantalla.
- El «Porque» se muestra después de cualquier elección.
- Puede incluir un `closing` de cierre histórico y un `comprehensionNote` cuando corresponde.

### Preguntas y ronda final
El banco se genera desde los archivos **`Preguntas 3 basico.md` a `Preguntas 8 basico.md`**:

- **10 preguntas por tema**, cada una con respuesta correcta, dos distractores y explicación.
- Las **3 opciones se desordenan** en pantalla en cada intento.
- **Modo Preguntas:** pestaña extra en cada tema con las 10 preguntas.
- **Ronda final:** al terminar J1, J2, J3 o J4 se muestran **3 preguntas al azar** del mismo tema antes de la pantalla de resultado.
- **Sin repetición:** se guarda el historial `qSeen` por usuario y tema; una pregunta no vuelve a aparecer hasta que se hayan mostrado las 10. Al agotarse, el ciclo se reinicia.
- La explicación se muestra **al acertar y al fallar**.
- Cada respuesta correcta suma **10 puntos**; la ronda final agrega esos puntos al puntaje del juego.
- El Modo Preguntas es **opcional** (no bloquea el Logro ni cambia las estrellas del tema), pero sus puntos **sí se suman** al total del tema. Usa las mismas 5 vidas: 0 errores → 3⭐, 1–2 → 2⭐, 3+ → 1⭐.

### Logro
- Se desbloquea al completar todas las actividades disponibles del tema (Aprende + juegos no pendientes).
- Muestra el mensaje final, estrellas, puntos y acceso para repetir juegos.
- Si hubo actividades pendientes por archivos faltantes, el Logro lo indica explícitamente.
- Al obtenerlo se registra una sola vez en el sistema existente:
  - `RK.Progress.markPageComplete('historia-<tema>', grado, 'historia')`
  - `RK.Progress.markGamePlayed('historia-<tema>')`
  - `RK.Stats.saveGameResult('historia-<tema>', …)`

En `v2/dashboard.html` las entradas `historia-*` se muestran como una tarjeta agregada **Historia, Geografía y Ciencias Sociales** (temas logrados, mejor puntaje y precisión) y en el historial aparecen con nombres legibles, por ejemplo *Historia · 3° Básico · Tema 1*.

## Gamificación de respaldo

El archivo **`Juegos Historia 3 a 8 basico.md` no está en el repositorio**. Para no inventar valores externos, se aplicaron reglas locales equivalentes a las del módulo de Matemáticas y se documentan aquí como **temporales**:

- **5 vidas** por juego.
- **10 puntos** por acierto.
- **+20 puntos** de bonus si el juego se completa sin errores.
- **Estrellas por juego:**
  - ⭐⭐⭐ 0 errores.
  - ⭐⭐ 1–2 errores.
  - ⭐ 3 o más errores.
- **J4:** las estrellas dependen del promedio final de los tres indicadores:
  - ⭐⭐⭐ promedio ≥ 68.
  - ⭐⭐ promedio ≥ 60.
  - ⭐ en caso contrario.
- **Logro:** se guarda una sola entrada por tema (`historia-<id>`), no una por actividad, para no saturar el dashboard.

Cuando llegue el archivo oficial de puntos/vidas/estrellas, basta con ajustar `rules` en `historia-data.js` y la lógica de J4 en `historia-engine.js`.

## Contenido pendiente y referencias faltantes

### Archivos fuente ausentes

- **`Juegos Historia 3 a 8 basico.md`** — define puntos, vidas y estrellas. Se usó la gamificación de respaldo descrita arriba.
- **`Seleccion por tema Historia.md`** — contiene los temas de 4°: Mayas, Aztecas, Incas y Reto mixto. Por eso 4° solo muestra los temas 4-4 a 4-7 y el hub indica el faltante. El banco de preguntas de **4-1 Mayas**, **4-2 Aztecas** y **4-3 Incas** ya está cargado en `historia-questions.js` y quedará disponible cuando se incorporen esos temas; no se inventó su Aprende, J1–J4 ni su Logro.

### Juegos o actividades externas referenciadas y no disponibles

| Tema | Actividad | Referencia externa | Estado en el módulo |
|---|---|---|---|
| 5-3 | J4 | juego 5.6 «Rumbo al parlamento» | Pendiente explícito |
| 6-7 | J4 | juego 6.6 «Un problema del barrio» | Pendiente explícito |
| 7-1 | J4 | juego 7.1 «Consejo de la Aldea» | Pendiente explícito |
| 7-5 | J4 | juego I-4 «Gobierna en los Andes» | Pendiente explícito |
| 8-2 | J3 | juego 8.3 (Las Casas / Sepúlveda) | Pendiente explícito |
| 8-3 | J4 | juego 8.5 «Vida en la frontera» | Pendiente explícito |
| 8-5 | J2 | juego 8.1 «Cadena de Causas» | Pendiente explícito |
| 8-6 | J4 | juego 8.6 «Plan para una región» | Pendiente explícito |

### Adaptaciones construidas solo con contenido del mismo tema

- **5-4 J1:** adaptado desde el J3 (el juego de mapa 5.2 no está).
- **6-1 J2:** secuencia construida desde las etapas escritas en Aprende (juego 6.2 no disponible).
- **6-3 J1:** adaptado desde el J3 (juego de mapa 6.3 no disponible).
- **6-4 J2:** secuencia construida desde los hitos de Aprende (juego 6.5 no disponible).
- **6-6 J1:** adaptado desde el J3 (juego de mapa 6.4 no disponible).
- **6-7 J1:** adaptado desde el J3 (juego 6.1 no disponible).
- **7-1 J1:** adaptado desde el J3 (juego de mapa 7.2 no disponible).
- **7-5 J1:** adaptado desde el J3 (juegos MY-1 y mapas no disponibles).

Cada adaptación muestra un aviso «Actividad adaptada» en la interfaz.

## Tratamiento de contenidos sensibles

- **6-5 Quiebre y recuperación de la democracia**
  - Aviso persistente de **revisión docente** en el hub y en la página del tema.
  - J1 «Reconoce la mirada»: dos interpretaciones, **sin ganador**, sin evaluar la opinión del estudiante.
  - J4: evalúa **comprensión histórica y respeto por los derechos humanos**, nunca la opinión política.
- **5-1 Conquista:** cierre explícito: «En la historia real hubo violencia y abusos; no siempre se eligió el diálogo.»
- **6-2 Organización de la República:** cierre: «Es un ejercicio actual de reflexión; en el siglo XIX la participación era muy restringida.»
- **5-3 Españoles y mapuches:** el Logro conserva el texto fuente: «La relación tuvo conflicto, intercambio y acuerdos.»

## Cómo probar localmente

Desde la raíz del repositorio:

```powershell
python -m http.server 8765
```

Luego abrir:

- `http://localhost:8765/v2/Historia/index.html`
- `http://localhost:8765/v2/Historia/tema.html?tema=6-5&j=j1`

También se puede entrar desde:

- `v2/Aprender/menu.html`
- `v2/Juegos/menu.html`
- `v2/index.html` (enlace «Historia» en la barra superior)

La sesión se lee de `rakin_session`. Sin sesión, el módulo funciona en **modo demo** y guarda el progreso local en `rakin_historia_invitado`. Con sesión, usa `rakin_historia_<usuario>` y registra estadísticas con las APIs existentes.

## Verificación realizada

- `node --check` sobre `historia-data.js`, `historia-questions.js` y `historia-engine.js`.
- Validador de datos: 35 temas, 3 fichas mínimas por tema, J1/J2/J3/J4 con estructura completa, 3 indicadores y 3 turnos en J4, opciones O/P/R, referencias pendientes consistentes.
- Validador de preguntas: 380 preguntas en 38 temas, 10 por tema, 5 campos por línea, 3 opciones distintas, numeración completa y sin preguntas duplicadas.
- Recorrido funcional en navegador: hub, Aprende, J1 parejas/mapa/miradas, J2, J3, J4, Modo Preguntas, ronda final de 3 preguntas, Logro, contenido pendiente, aviso 6-5 y guardado de progreso/estadísticas.
- Verificado que las preguntas y las opciones cambian entre partidas y que no se repiten hasta completar las 10 del tema.

## Limitaciones conocidas

- Los mapas son **esquemas** (no cartografía real) y las zonas de los pines son aproximadas.
- El J1 de 3-3 y 3-4 usa un esquema de continentes/zonas climáticas; el de 3-4 muestra las franjas térmicas y los trópicos.
- Las actividades de mapa adaptadas desde J3 son sustituciones temporales, no los juegos originales.
- Falta el contenido de 4° (Mayas, Aztecas, Incas, Reto mixto) y los juegos externos listados. Sus bancos de preguntas ya están cargados, pero no se muestran hasta que exista el tema completo.
- El archivo oficial de puntos/vidas/estrellas sigue pendiente.
- **No se ha modificado ni publicado nada en GitHub.** Los cambios están solo en el árbol de trabajo local.
