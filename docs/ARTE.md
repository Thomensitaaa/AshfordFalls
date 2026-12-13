# Guía de estilo · Pixel art

Objetivo: que **todo** el pixel art de Ashford Falls (mapa, edificios, props, personajes, interfaz y efectos) parezca hecho por la misma mano.

## Escala (canon)

| Elemento | Tamaño |
|---|---|
| **Vista** | **Lateral 2.5D** (ronda 25): la calle se recorre de izquierda a derecha y hay una franja de profundidad |
| **Tile del mundo** | 16 px de ancho × 6 px de fondo en el decorado, que se dibuja a **escala ×2** (`src/iso.js`: `TXN`, `TYN`, `WS`) |
| **Personaje (frame)** | **34 × 52 px** (modelo 2, figura ≈ 24 × 46) a escala ×1; hojas en `assets/sprites/` |
| Fachadas | Planas, de frente; la altura de un piso ≈ 38 px nativos (76 px en pantalla de mundo) |

> ⚠️ **Provisional**: los NPC que aún no tienen hoja del modelo 2 (Ray, Dot, Mercer, Holloway, Gus, Whitaker, peatones y Danny) usan el generador antiguo de 20 × 32 px a escala ×2 (Danny ×1,5). Hay que dibujarles hojas con vistas de frente, espalda y perfil.

## Estilo de detalle (inspirado en *FNAF: Into the Pit*)

Desde la ronda 25 el mapa es en **vista lateral**. Del estilo de referencia se toma solo el acabado del pixel art:
- **Proporciones poco chibi**: cabeza de 12 × 13 px (un tercio de la altura), cara delgada con mentón y mandíbula sombreada, cuello visible, torso y piernas largos, brazos que llegan a la cadera.
- **Caras expresivas, pero no «kawaii»**: ojos pequeños (2 × 2) con párpado superior marcado y pupila de 1 px, cejas bajas y rectas, nariz con sombra, sin colorete.
- **Pelo trabajado**: volumen que sobresale del cráneo, flequillo de puntas irregulares, mechones oscuros y brillo arriba a la izquierda. Expresiones mínimas: normal, sarcástico, miedo, enfado, hablar y parpadeo.
- **Texturas sucias con tramado**: ropa y pelo con tramado en el lado de sombra y algo de «grano» suelto.
- **Contorno grueso de 2 px**: anillo interior #140c1c + anillo exterior #2a1a3a.
- No se copian personajes, logotipos ni nombres de esa saga.

## Reglas de consistencia

1. **Paleta cerrada de ~32 colores.** Todos los sprites, fondos e interfaz usan solo colores de la paleta. Nada de colores sueltos en el código: todo sale de un único archivo (`src/art/palette.js`, por crear).
2. **Contorno grueso de 2 px** en personajes y props (interior #140c1c, exterior #2a1a3a); 1 px en edificios y suelo.
3. **Luz siempre desde arriba a la izquierda.** Caras iluminadas: superior e izquierda. Caras en sombra: derecha. Lo mismo para edificios, props y personajes.
4. **Sin escalados ni rotaciones.** Píxeles siempre enteros. El zoom de cámara solo en múltiplos enteros (×2, ×3, ×4). Nada de sprites estirados, girados ni con subpíxeles (la lluvia y las partículas también siguen esta regla).
5. **Filtro NEAREST** siempre (ya activo en `render.js`).
6. Las luces dinámicas y la niebla son la única excepción a la paleta: tiñen la imagen, pero no añaden sprites con colores nuevos.

## Paleta base (propuesta, 32 colores)

Mantiene los colores de la interfaz actual (rosa neón `#ff4fb0`, cian `#28e0ff`, dorado `#ffd35a`, noche violeta).

```
Oscuros / contorno : #0a0614 #1a1020 #2a1a3a #3a2a4a
Noche / violetas   : #4a2a6a #5a2a7a #7a3ad8 #9a6ab8
Neón               : #ff4fb0 #ff6ab0 #28e0ff #9adf6a
Cálidos            : #ffd35a #e8792b #c8502a #c8283c
Pieles             : #f2d2b8 #f1c7a0 #d8a07a #c88a60 #8a5a3a #6a4028
Madera / tierra    : #8a5a3a #5a3a2a #c2a46a
Azules / ropa      : #2e4a7a #4a6aa0 #7a9ac8 #1f2a55
Grises / claros    : #3a3a4a #8a8a8a #dcdcdc #f4ecdc
Verdes (Rezagado)  : #0f2a28 #1f4a48 #2f6a66 #4a8a84 #8ac8b8
```

*(Hay que cerrarla en 32 exactos al hacer la migración; los colores de los PNJ actuales se ajustarán al más cercano.)*

## Personajes

- 5 vistas pintadas (S, SE, E, NE, N); las otras 3 son reflejos horizontales.
- Animaciones: andar de 4 frames y estar quieto de 2 frames; sentarse y correr.
- Retratos de diálogo: escala ×2 del sprite con fondo de color propio (ya existe `portraitBg`).

## Criaturas

- **Rezagado**: rompe la escala a propósito: **24 × 48 px**, el doble de alto que un humano. Gigante flácido de piel verde azulada agrietada, cuello largo, boca de dientes y ojos brillantes (ver `ejemplos/rezagado.html`).
- **Ahogados**: tonos verdosos y apagados dentro de la paleta, con brillo húmedo de 1 px.
- **Señorita Pip**: solo aparece en pantalla de TV (estética de emisión, scanlines). Es el único sprite «de vídeo».
