# Ashford Falls

> *«Es Ashford Falls, Jason. Aquí nunca pasa nada.»* — Tío Ray

**Ashford Falls** es una aventura de misterio y terror en pixel art con vista lateral, ambientada en un pueblo estadounidense en **abril de 1986**, la semana en que el cometa Halley vuelve a pasar cerca de la Tierra.

Juegas principalmente como **Jason Dalton**, de 14 años, recién llegado de Portland, que trabaja en el videoclub de su tío, *Rewind Video*. De día: turnos, vecinos, recreativas y nostalgia. De noche: una emisora muerta desde 1962 vuelve a emitir a las **3:33**, y la Señorita Pip empieza a decir nombres de niños.

A lo largo de la historia puedes **cambiar entre cuatro protagonistas** (Jason, Kevin, Danny y Carla), cada uno con su vida, su habilidad y su inventario.

## Cómo jugar

No hace falta compilar nada. Sirve la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 8000
```

Después abre `http://localhost:8000`. (Abrir `index.html` con doble clic no funciona porque los módulos ES necesitan un servidor.)

**Plataformas objetivo:** navegador de escritorio (teclado y ratón) y mando (gamepad).

## Estado actual

- ✅ **Capítulo 1 · La Hora del Sueño**: el Día 1 se puede jugar entero (videoclub, la calle, 9 PNJ con rutinas, documentos, pegatinas, 2 misiones secundarias y el suceso de las 3:33).
- ⏳ Día 2 y siguientes: ver [`docs/CAPITULOS.md`](docs/CAPITULOS.md).

## Documentación del proyecto

| Documento | Contenido |
|---|---|
| [`docs/BIBLIA.md`](docs/BIBLIA.md) | Lore canónico: historia del pueblo, la Señorita Pip, cronología 1910-1986 |
| [`docs/PERSONAJES.md`](docs/PERSONAJES.md) | Fichas de personajes, secretos y relaciones |
| [`docs/REGLAS.md`](docs/REGLAS.md) | Reglas del mundo y mecánicas de juego |
| [`docs/CAPITULOS.md`](docs/CAPITULOS.md) | Estructura por capítulos y finales |
| [`docs/MAPA.md`](docs/MAPA.md) | Mapa del pueblo: 12 zonas y la red de agua (acueducto, canales, alcantarillas) |
| [`docs/ARTE.md`](docs/ARTE.md) | Guía de estilo de pixel art (escala 24 px, paleta, reglas) |
| [`docs/CINEMATICAS.md`](docs/CINEMATICAS.md) | Estilo de las cinemáticas y escenas gore |
| [`docs/JUGABLES.md`](docs/JUGABLES.md) | Los 4 personajes jugables, cambio de personaje e inventario |
| [`docs/ejemplos/`](docs/ejemplos/) | Ejemplos: estilos de cinemática y hoja de animaciones |
| [`docs/DECISIONES.md`](docs/DECISIONES.md) | Registro de las decisiones de diseño (las tandas de preguntas) |
| [`docs/PENDIENTE.md`](docs/PENDIENTE.md) | Cosas por decidir y tareas de desarrollo |

## Tecnología

JavaScript vanilla (módulos ES) + [PixiJS 7](https://pixijs.com/) desde CDN. Sin herramientas de compilación.

```
src/art/      pintores procedurales (personajes, edificios, props)
src/data/     escenarios, PNJ, historia y diálogos
src/engine/   render, mundo, entidades, clima, audio sintetizado, interfaz, bucle de juego
```

## Clasificación

**+18.** Terror, desapariciones de menores y escenas puntuales de gore.

## Licencia

- **Código** (`src/engine`, `src/util.js`, `src/iso.js`, `src/main.js`, `index.html`): [MIT](LICENSE).
- **Historia, personajes, lore, diálogos y arte** (`src/data`, `src/art`, `docs`): todos los derechos reservados. Ver [`LICENSE-CONTENIDO.md`](LICENSE-CONTENIDO.md).
