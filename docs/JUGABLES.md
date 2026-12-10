# Personajes jugables y cambio de personaje

## Concepto

Inspirado en el sistema de cambio de personaje de los juegos de mundo abierto: **cuatro protagonistas independientes**. Cada uno tiene su vida, su rutina, su casa y su inventario. Según la misión, **van por separado o juntos**.

- Cuando no controlas a un personaje, **sigue su rutina** (como los PNJ actuales): Jason trabaja en Rewind Video, Kevin está en el Galaxy Arcade, etc.
- Algunas misiones son **individuales** (solo puede hacerlas un personaje), otras **en grupo** (la pandilla va junta y cambias entre ellos sobre la marcha), y otras **en paralelo** (cada uno hace una parte en un sitio distinto del pueblo).

## Cómo se cambia

1. Mantener pulsado **Q** (teclado) o **LB** (mando) → aparece la **rueda de selección** con los cuatro retratos.
2. Al elegir, la **cámara sube** sobre los tejados de Ashford Falls, se desplaza por el mapa y **baja** sobre el otro personaje, que está haciendo lo suyo.
3. Si los personajes están juntos, el cambio es instantáneo.

Restricciones:
- **No se puede cambiar** durante una persecución, un diálogo o una escena.
- **De noche**, un personaje que está solo y lejos queda «en peligro» si lo abandonas en una zona oscura (el miedo sigue subiendo).
- Un personaje puede **no estar disponible** si la historia lo bloquea (castigado en casa, en el hospital, desaparecido…).

## Los cuatro protagonistas

### Jason Dalton · 14 · «El que ve la señal»
- **Personalidad**: sarcástico pero noble. Hace bromas para tapar el miedo y nunca deja a nadie atrás. Es nuevo en el pueblo y todos lo miran.
- **Habilidad: Ver la señal.** Por su sangre Dalton es **inmune a Pip**: puede mirar teles y emisiones sin que lo nombren y **ve rastros de la señal** (cables que vibran, estática en el aire, huellas húmedas de los nombrados) que los demás no ven.
- **Base**: Rewind Video (tiene las llaves).
- **Debilidad**: Pip lo conoce. Las emisiones le suben más el miedo que a nadie.

### Kevin · 13 · «El que se cuela»
- **Personalidad**: valiente, impulsivo y bocazas. El primero en meterse donde no debe. Esconde el miedo con chulería.
- **Habilidad: Escalar y colarse.** Trepa vallas, canalones y escaleras de incendios. **Entra por ventanas, conductos y huecos** que los demás no caben o no se atreven.
- **Base**: Galaxy Arcade.
- **Debilidad**: hace ruido y no sabe estarse quieto: le cuesta esconderse.

### Danny · 13 · «El inventor»
- **Personalidad**: miedoso, listo y leal. Se queja de todo, pero siempre va. Es el mejor amigo de Kevin.
- **Habilidad: Inventor.** **Combina y repara objetos** que nadie más puede: walkie-talkies, flash de cámara potenciado, trampas de ruido, linternas de varias pilas. Es el único que hace las combinaciones avanzadas.
- **Base**: el garaje de su casa *(nueva zona)*.
- **Debilidad**: lento y con poco aguante; el miedo le sube rápido.

### Carla · 16 · «La enciclopedia»
- **Personalidad**: seca, irónica y solitaria. Lleva siempre el walkman. Lee todo lo que cae en sus manos. Le cuesta confiar en críos, pero acaba protegiéndolos.
- **Habilidad: Enciclopedia.** **Lee documentos y descifra** pistas, mapas, códigos y recortes que los demás solo ven como papeles. Puede **cruzar documentos** del expediente para sacar conclusiones nuevas. (Con su radio también oyó la emisora de Pip antes que nadie: es su puerta de entrada al misterio.)
- **Base**: la biblioteca municipal *(nueva zona)*.
- **Debilidad**: no corre ni trepa: en las persecuciones es la más vulnerable.

## Inventario

### Propio + expediente compartido
- Cada personaje lleva **su propia mochila** con objetos físicos.
- Los **documentos, notas del Cuaderno de criaturas y pistas** van a un **Expediente** compartido por la pandilla.
- Para pasar objetos hay que **reunirse** (o dejarlos en un escondite común, como la trastienda de Rewind Video).

### Mochila en cuadrícula
- Espacio limitado por huecos (como en los survival horror clásicos). Los objetos ocupan 1×1, 1×2, 2×2…
- Tamaño de mochila por personaje: Jason 4×3, Kevin 3×3, Danny 4×4 (lleva herramientas), Carla 3×4.

### Ranuras rápidas (equipables)
- **2 ranuras rápidas** por personaje: linterna, walkman, cámara, bate, petardos, walkie…
- Se cambian con las flechas o con la cruceta del mando.

### Combinar objetos
- Combinaciones básicas que puede hacer cualquiera: pilas + linterna, cinta + walkman.
- **Combinaciones avanzadas: solo Danny** (flash potenciado, trampa de ruido, radio-baliza…).

### Dinero y tienda
- **Sueldo**: Jason cobra en Rewind Video (3 $/hora). Los demás tienen paga, recados y monedas en papeleras.
- **Tiendas**: ferretería de Gus (pilas, linternas, velas, cinta adhesiva) y Dot's Diner (comida que baja el miedo).
- *Recuerda que Gus y Dot son Vigilantes: lo que compras puede darles información.*

## Controles propuestos

| Acción | Teclado | Mando |
|---|---|---|
| Rueda de personaje | Mantener Q | Mantener LB |
| Inventario | I / Tab | Y |
| Ranura rápida 1 / 2 | 1 / 2 | Cruceta ← / → |
| Usar objeto equipado | F | RB |
| Habilidad del personaje | E | X |

> En el código actual, Q es «cancelar»: al implementar la rueda hay que reasignarlo.
