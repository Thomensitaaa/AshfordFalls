# Pendiente

## Por decidir (nombres provisionales)
Estos nombres los propuso Claude y se pueden cambiar:
- [ ] Dr. **Leonard Ashby**, director del Museo y líder de los Vigilantes
- [ ] **Ruth Ann Pruitt**, la niña desaparecida en 1962
- [ ] **Elias Dalton**, el antepasado que inundó el valle en 1934
- [ ] Fecha exacta del Día 1 (propuesta: jueves 3 de abril de 1986)
- [ ] Edad de Tommy Briggs (propuesta: 10)
- [ ] ¿Quién apagó la tele de Karen en 1962? (¿su padre? ¿Whitaker?)
- [ ] ¿Quiénes son Rezagados entre los vecinos de día? (Con el nuevo aspecto gigante, ¿siguen pareciendo vecinos normales de día?)
- [ ] Tipos de Rezagado (¿uno por época: 1910, 1962, 1986?) y si se ven restos de su ropa
- [x] Nombre del hermano pequeño de Kevin: **Marcus** (7) (ver EN_EL_JUEGO 2l)
- [x] Fecha de la demolición de Fairhaven: **lunes 14 de abril** (adelantada; antes «junio»)
- [ ] Nombres y textos definitivos de los 5 finales
- [ ] Filtro opcional de gore en las opciones
- [ ] ¿**Doc Pruitt** (farmacia) es pariente de Ruth Ann Pruitt?
- [ ] ¿El **señor Fitch** (plaza) es el padre de Robert Fitch, uno de los 7 de Fairhaven?
- [ ] ¿Qué pasó en **1971** (banderín del gimnasio)? ¿Y por qué el museo fotocopió los **nacimientos de 1968**?
- [ ] ¿De quién es la **cajita de música de 1962** de la casa de empeños?
- [ ] ¿El Galaxy Arcade se queda en la Calle Mayor centro (como en el juego) o va junto al Arco (como en MAPA)?
- [ ] Revisar todo lo marcado *(provisional)* en [`EN_EL_JUEGO.md`](EN_EL_JUEGO.md)
- [ ] La **carta de Dalton**, la **campana** (¿qué es exactamente y por qué llama?), el **cliente de Mort** y el **nº 13**
- [x] Día 3: cómo empieza según el final del Día 2 (misma mañana, escenas distintas: ver EN_EL_JUEGO 2k)

## Desarrollo
### Arte (prioridad 1)
> Esta lista es del modelo isométrico antiguo. Con la vista lateral (rama `vista-lateral`) seguramente ya no aplica: revisar antes de hacer nada.

- [ ] Migrar baldosas de 32×16 a **24×12** (`src/iso.js`: `TW`, `TH`, `toS`, `fromS`, `tileDirFromInput`, `dirFromTile`)
- [ ] Migrar personajes de 20×32 a **16×24** (`src/art/characters.js`: `CW`, `CH`)
- [ ] Reajustar props y edificios (`src/art/props.js`) y las coordenadas de `src/data/scenes.js`
- [ ] Crear `src/art/palette.js` con la paleta cerrada de 32 colores y hacer que todo el arte la use
- [ ] Contorno de 1 px uniforme y luz desde arriba a la izquierda en todos los pintores
- [ ] Zoom de cámara solo en múltiplos enteros

### Sistemas
- [ ] Guardado **solo al terminar el día** (ahora hay autoguardado en `game.js`)
- [x] Medidor de miedo visible en el HUD + efectos (viñeta VHS, alucinaciones)
- [ ] Completar el soporte de mando (ya hay soporte básico en `src/engine/input.js`)
- [x] **Cambio de personaje**: rueda (Q / LB) y miembros separados en otra escena (Danny en el tramo 4)
- [ ] Cámara aérea al cambiar y rutinas de los 4 jugables (ver `JUGABLES.md`)
- [ ] **Inventario nuevo**: mochila en cuadrícula por personaje, expediente compartido, 2 ranuras rápidas, combinar objetos (ampliar `ui.renderInv` y `g.inv`). *Dinero y tienda: versión sencilla hecha (data/tiendas.js); falta usar los objetos.*
- [ ] Nuevas zonas: garaje de Danny, biblioteca municipal
- [ ] Salas seguras con baúl, recursos escasos, puzles y llaves, defensa de emergencia
- [ ] Redibujar el Rezagado con el nuevo aspecto (24×48)
- [ ] Game over nocturno con escena de captura
- [ ] Sistema de relaciones visible (ya existe `g.rel()`)
- [ ] Turno diario en el videoclub con tareas variables
- [x] COMET RUN como minijuego jugable

### Cinemáticas
- [ ] Sistema de cinemáticas en el motor (cámara, zoom entero, viñetas superpuestas, cuadros de diálogo)
- [ ] Arte de viñetas gore ultradetalladas (primera: la muerte de Mercer)
- [ ] Cambiar en el Día 1 la nota del Rezagado y la frase del teléfono a la nueva regla de los cortes de luz

### Historia
- [x] Capítulo 1 · Día 2: rescate de Tommy Briggs (4 tramos y 4 finales)
- [x] Capítulo 2 · Día 3 · tramo 1 (la mañana después)
- [x] Capítulo 2 · Día 3 · tramo 2 (la Feria del Cometa)
- [x] Capítulo 2 · Día 3 · tramo 3 (Ray y R.V.)
- [ ] Capítulo 2 · Día 3 · tramo 4 (Fairhaven de noche, 00:00–3:33)
- [ ] Capítulo 2 · Día 4 (domingo): comisaría con Mercer, Casa de Compuertas, El Túnel y muerte de Mercer
- [x] Secundarias del cine, el museo, la comisaría, el juzgado y el gimnasio (tanda 2, solo ambiente)
- [ ] Barrido de textos que se cortan en los cuadros de diálogo
- [ ] Textos de objetos en la voz de cada personaje (ahora los comenta Jason si va en el grupo; si no está, el que llevas dice una frase neutra)
- [ ] Ajustar diálogos del Día 1 al canon (por ejemplo, pistas de que Dot, Gus y Holloway son Vigilantes)

### Publicación
- [ ] GitHub Pages. Ojo: en repos **privados** Pages necesita un plan de pago de GitHub (Pro o superior)

## Siguiente sesión (orden acordado, ronda 26)
1. ✅ **Mapa de lado** con los sprites del modelo 2 y sus animaciones.
2. Arreglos: ✅ Rezagado con la regla nueva (oscuridad + no mirarlo); ✅ clima y reloj en el menú de desarrollador; ⬜ pausa real de criaturas; ⬜ guardado por días y puntos seguros; ⬜ mochilas individuales.
3. ✅ **Electricidad, radio y Estática** (cuadro eléctrico, la Estática en el cuarto de Tommy).
4. ✅ **Día 2 completo** (horario por tramos, rescate en grupo y 4 finales). ✅ COMET RUN jugable.
