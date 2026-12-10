# Reglas del mundo y mecánicas

## Reglas de la Señorita Pip

1. **Emite a las 3:33** de la madrugada por cualquier tele, radio o teléfono cercano, aunque esté apagado o desenchufado.
2. **Nombra a niños que estén despiertos** viendo u oyendo su señal. («Todos los niños buenos deberían estar dormidos.»)
3. **Un niño nombrado desaparece la noche siguiente.** Hay **24 horas** para salvarlo.
   - Durante ese día el niño está ausente: no habla, falta a clase «por enfermo» y **sueña con agua**.
   - La desaparición se rompe con **luz**, **ruido** o **cortando la señal** de Pip en el momento en que viene a por él.
4. **La sangre Dalton** no la alimenta: Pip no puede llevarse a un Dalton nombrado. Los teme y los desea.
5. Su fuerza **crece a medida que el Halley se acerca** (máximo el 11 de abril) y depende de lo roto que esté el sello del embalse.
6. Nombrar a alguien deja huella: el vídeo de Rewind Video graba cada emisión en una cinta «CANAL 9 — 3:33».

## Criaturas

### Los Rezagados
- **Qué son**: adultos que de niños fueron nombrados y «volvieron» vacíos. Sirven a Pip.
- **Aspecto**: altos, demasiado delgados, brazos hasta las rodillas.
- **Regla principal**: **se mueven en los cortes de luz.** Solo avanzan cuando una luz parpadea o se apaga, o cuando la imagen tiene estática. Con luz estable se quedan quietos.
- El jugador controla el peligro: encender, apagar, reparar o romper luces cambia por dónde pueden avanzar.
- Odian la luz directa y estable.
- De día parecen vecinos normales con la mirada perdida. Descubrir quién es Rezagado es parte del misterio.

### Los Ahogados del embalse
- **Qué son**: habitantes del pueblo viejo de 1934, atrapados con Pip bajo el agua.
- **Salen cuando llueve** y **se mueven por el agua**: charcos, cunetas, alcantarillas.
- **No pueden cruzar suelo seco.** Se les esquiva subiendo a sitios altos, buscando zonas secas o secando el camino (sal, fuego, lonas).
- Por eso la lluvia de la sequía «da mal rollo».

### Los Vigilantes del Cometa (humanos)
- Son personas: no se mueven por reglas sobrenaturales. Vigilan, mienten, cierran puertas y, en los últimos capítulos, persiguen a Jason.

## Progresión contra las criaturas

| Fase | Capítulo | Qué puede hacer Jason |
|---|---|---|
| **1 · Indefensos** | Cap. 1 | Huir, mantenerla a la vista, buscar la luz |
| **2 · Trucos** | Cap. 2-3 | Armas improvisadas: linterna potente, flash de cámara, petardos, bate, ruido con el walkman |
| **3 · Contraseñal** | Cap. 4 | Emitir desde la antena del Canal 9 para tapar a Pip |

Las armas improvisadas **aturden o espantan**, no matan. Un Rezagado nunca muere del todo con un bate.

## Medidor de miedo

Visible en el HUD. **Sube** con la oscuridad, las criaturas, las emisiones y estar solo. **Baja** con luz, compañía de aliados, el videoclub iluminado y la música.

Cuando está alto:
- **Imagen**: viñeta, estática VHS, colores apagados.
- **Alucinaciones**: siluetas falsas, voces, objetos que cambian de sitio.
- **Controles torpes**: Jason corre peor y se le puede caer la linterna.
- **Diálogos**: Jason responde nervioso y los PNJ lo notan.

## Capturas y muerte

- **Persecución nocturna libre** → **game over** con escena explícita (+18), y vuelves al último guardado.
- **Momentos de historia** (como el Día 1) → **Jason despierta** en otro sitio con consecuencias: pierde un objeto, tiempo o relación, o un nombrado se acerca más a su final.

## Guardado

- **Solo al terminar cada día.** Perder una noche cuesta caro.
- *(El código actual del Día 1 tiene autoguardado; hay que adaptarlo. Ver `PENDIENTE.md`.)*

## Sistemas de juego

- **Trabajo en el videoclub**: turno diario con tareas (colocar cintas, atender clientes, recomendar películas, rebobinar). Da dinero y excusas para estar en el centro del pueblo.
- **Relaciones con PNJ**: suben con conversaciones, favores y decisiones. Desbloquean pistas, ayuda nocturna y finales.
- **Coleccionables**: documentos, pegatinas del cometa, cintas «CANAL 9 — 3:33» y récords de COMET RUN.
- **Minijuegos**: COMET RUN jugable, sintonizar la radio de Carla, rebobinar cintas y reparar la antena.
- **Ciclo día/noche y clima**: los PNJ tienen rutinas. La lluvia activa a los Ahogados y la noche, a los Rezagados.

## Personajes jugables e inventario

Ver [`JUGABLES.md`](JUGABLES.md).

## Controles

- Teclado y ratón.
- Mando (gamepad): soporte básico ya implementado; falta completarlo.
