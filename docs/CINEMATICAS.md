# Cinemáticas

Ejemplo de los estilos que se compararon: `docs/ejemplos/cinematicas.html`.

## Estilo elegido: motor del juego + viñetas

- Las cinemáticas se hacen **dentro del motor**, con el mismo pixel art que al jugar (baldosas de 24×12, personajes de 16×24). Así no se corta la tensión entre jugar y ver.
- La cámara solo usa **zoom entero** (×1, ×2, ×3) y cortes secos.
- En los momentos clave aparece una **viñeta**: un recuadro superpuesto con un primer plano dibujado a más resolución (caras, manos, objetos).
- Los diálogos usan el mismo cuadro que el juego.

## Viñetas gore: ultradetalladas

Las escenas gore rompen la escala del juego **solo dentro de la viñeta**:
- Arte pintado a mano a **mucha más resolución** que los sprites (por ejemplo, viñetas de 160×120 px o a pantalla completa), con la misma paleta, contorno de 1 px y luz desde arriba a la izquierda.
- Animación fotograma a fotograma (6-12 fotogramas) en el momento del impacto.
- La viñeta se abre con un corte seco y se cierra con un fundido a negro o a rojo.
- El resto de la escena sigue en el motor, a escala normal.

## Escena principal: la muerte del agente Mercer

**«Cheese pull»**: el cuerpo de Mercer se parte en dos y la carne se estira entre las dos mitades como queso fundido, con tendones y piel tensos antes de romperse.

**Asesino**: un Rezagado. **Cuándo**: final del Capítulo 2, apagón en Fairhaven, mientras Mercer protege a la pandilla.

Guion visual propuesto:
1. **Motor**: plano general. Mercer ilumina con la linterna. La luz parpadea.
2. **Motor**: en cada parpadeo, la criatura está más cerca (regla de los cortes de luz).
3. **Viñeta**: primer plano de Mercer. Se da cuenta.
4. **Viñeta gore ultradetallada**: las manos largas lo agarran por los hombros y la cintura. Separación lenta en 8-10 fotogramas: la ropa se rasga y la carne y los tendones se estiran en hilos entre las dos mitades hasta romperse.
5. **Motor**: la linterna cae al suelo y rueda; su haz ilumina un charco que se extiende.
6. Fundido a negro. Reacción de la pandilla (si están presentes).

## Lista de cinemáticas
| Momento | Notas |
|---|---|
| Inicio y final de cada capítulo | Motor + viñetas |
| Emisiones de Pip a las 3:33 | Una distinta cada noche, en pantalla de tele |
| Flashbacks: 1910, 1962, 1979 | Jugables o vistos; con filtro de época |
| Capturas y muertes (game over) | Cortas, con viñeta gore, porque se repiten |
| Muerte de Mercer | La escena gore principal |
