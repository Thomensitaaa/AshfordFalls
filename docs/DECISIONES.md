# Registro de decisiones de diseño

Respuestas del autor a las tandas de preguntas (10 de diciembre de 2026). La primera columna es la pregunta y la segunda, lo que se decidió.

## Tanda 1 · Repositorio
| Pregunta | Decisión |
|---|---|
| Nombre | `AshfordFalls` |
| Visibilidad | Privado |
| Idioma | Todo en español |
| Licencia | Código MIT + historia y arte con todos los derechos reservados |

## Tanda 2 · Visión
| Pregunta | Decisión |
|---|---|
| Género | Mezcla de aventura de misterio con terror y aventura narrativa nostálgica |
| Duración | Abierto, por capítulos |
| Plataformas | Navegador de escritorio + mando (gamepad) |
| Clasificación | +18, con alguna escena gore |

## Tanda 3 · Protagonista
| Pregunta | Decisión |
|---|---|
| Edad de Jason | 14 |
| Por qué se mudaron | Problemas económicos + la madre se sintió «llamada» |
| La madre y el misterio | Superviviente de 1962 (nombrada por Pip, no lo recuerda) |
| Personalidad | Sarcástico pero noble |

## Tanda 4 · Lore central
| Pregunta | Decisión |
|---|---|
| Señorita Pip | Entidad que llega con el cometa cada 76 años y se alimenta de niños |
| Embalse de 1934 | Se inundó para sellar algo; la sequía rompe el sello |
| Niños de Fairhaven | Siguen vivos al otro lado **y** fue un crimen humano |
| Por qué 1979 | Intento fallido de la secta de adelantar la llegada |

## Tanda 5 · Criaturas
| Pregunta | Decisión |
|---|---|
| Rezagados | Adultos que de niños fueron nombrados y volvieron vacíos |
| Progresión | Luz → sonido → contraseñal, **y** armas improvisadas |
| Otras amenazas | Los Ahogados del embalse + la secta humana |
| Gore | Pocas escenas clave **y** en las capturas del jugador |

## Tanda 6 · Mecánicas
| Pregunta | Decisión |
|---|---|
| Captura | Mezcla: game over de noche, consecuencias en momentos de historia |
| Medidor de miedo | Sí, visible |
| Sistemas | Trabajo en el videoclub, relaciones, coleccionables, minijuegos |
| Guardado | Solo al terminar cada día |

## Tanda 7 · Personajes
| Pregunta | Decisión |
|---|---|
| R.V. | Ray de joven |
| Voz del teléfono | Uno de los niños de Fairhaven |
| Secreto de Ray | Estuvo en El Túnel en 1979 |
| 1962 | La secta probó la señal del Canal 9 |

## Tanda 8 · Detalles de familia
| Pregunta | Decisión |
|---|---|
| Iniciales R.V. | Raymond Vance Dalton |
| Edades | Karen 32, Ray 22 (15 en 1979) |
| Niño de la voz | **Jorge Thomen** |
| Padre de Jason | Murió |

## Tanda 9 · Huecos del lore
| Pregunta | Decisión |
|---|---|
| Jorge Thomen | Octavo niño, borrado de los registros |
| Nombre de la madre | Karen Dalton |
| Niña de 1962 | Fueron dos niñas: una desapareció y Karen se salvó |
| La secta | Los Vigilantes del Cometa (familias fundadoras, organizan la Feria) |

## Tanda 10 · Estructura y tecnología
| Pregunta | Decisión |
|---|---|
| Capítulos | 1 capítulo = 1 misterio |
| Finales | Múltiples, según decisiones y relaciones |
| Pandilla | Kevin, Danny, Carla, Whitaker y el agente Mercer |
| Tecnología | Mantener JS + PixiJS sin compilar + GitHub Pages |

## Tanda 11 · Reglas de Pip
| Pregunta | Decisión |
|---|---|
| A quién nombra | Niños despiertos a las 3:33 |
| Tras ser nombrado | Desaparece la noche siguiente (24 h para salvarlo) |
| Inmunidad | La sangre Dalton «no sabe bien» |
| Tommy Briggs | Rescatable en el Capítulo 1 |

## Tanda 12 · Ajustes
| Pregunta | Decisión |
|---|---|
| Texto final del Día 1 | Tommy falta a clase «por enfermo» (texto ya cambiado en `game.js`) |
| Orden de capítulos | Canal 9 → Fairhaven → Embalse → Cometa |
| Ahogados | Salen con la lluvia, se mueven por el agua y no cruzan suelo seco |
| Efectos del miedo | Imagen distorsionada, alucinaciones, controles torpes, diálogos distintos |

## Tanda 13 · La secta y el pasado
| Pregunta | Decisión |
|---|---|
| Vigilantes entre los vecinos | Dot, Gus y la señora Holloway |
| Líder en 1979 | El director del Museo |
| 1910 | Pip llegó y se llevó a 13 niños; en 1934 un Dalton dirigió la inundación |
| Jorge Thomen | Sigue atrapado con 11 años; rescatarlo es un final posible |

## Tanda 14 · Pixel art
| Pregunta | Decisión |
|---|---|
| Escala | Baldosa de 24 × 12 px; personajes de 16 × 24 px |
| Consistencia | Paleta cerrada de ~32 colores, contorno de 1 px, luz desde arriba a la izquierda, sin escalados ni rotaciones |
| Cuándo | Documentarlo ahora y migrar después |

## Tanda 15 · Cambio de personaje e inventario
| Pregunta | Decisión |
|---|---|
| Personajes jugables | Jason + la pandilla (Kevin, Danny, Carla), independientes; según la misión van juntos o por separado |
| Cómo se cambia | Rueda + cámara aérea; cada uno sigue su rutina cuando no lo controlas |
| Inventario | Propio de cada personaje + expediente compartido de documentos |
| Añadidos | Mochila en cuadrícula, objetos equipables, combinar objetos, dinero y tienda |

## Tanda 16 · Habilidades
| Personaje | Habilidad |
|---|---|
| Jason | Ver la señal (inmune a Pip, ve rastros de la señal) |
| Kevin | Escalar y colarse |
| Danny | Inventor (combina y repara objetos) |
| Carla | Enciclopedia (lee documentos y descifra pistas) |

## Tanda 17 · Cinemáticas y gore
| Pregunta | Decisión |
|---|---|
| «Cheese pull» | Cuerpo partido en dos que se estira (carne y tendones tensos entre las dos mitades) |
| Víctima | El agente Mercer |
| Estilo | **Motor del juego + viñetas**, con las viñetas gore **ultradetalladas** (ver `CINEMATICAS.md`) |
| Cuándo | Inicio y final de capítulo, emisiones de Pip a las 3:33, flashbacks (1910, 1962, 1979), capturas y muertes |

## Tanda 18 · Criaturas
| Pregunta | Decisión |
|---|---|
| Regla del Rezagado | **Se mueve en los cortes de luz**: solo avanza cuando una luz parpadea o se apaga, o cuando hay estática |
| Criaturas nuevas | La Estática, los Sonámbulos, los 7 de Fairhaven y la forma real de Pip (jefe final) |
| Muerte de Mercer | La causa un Rezagado al final del Capítulo 2, en Fairhaven, protegiendo a la pandilla durante un apagón |
| «El otro lado» | El Canal Muerto |
| Vínculos de la pandilla | Kevin: su hermano pequeño es el próximo nombrado. Danny: su abuelo trabajó en la presa de 1934. Carla: su tía es Lisa Marsh, de Fairhaven |

## Tanda 19 · Rezagado al estilo Resident Evil
| Pregunta | Decisión |
|---|---|
| Qué tomar de Resident Evil | **Solo la estética** del Rezagado; su comportamiento sigue siendo el de los cortes de luz |
| Aspecto | Según la imagen de referencia del autor: gigante flácido, cabeza pequeña y calva, cuello largo, boca enorme de dientes, ojos brillantes, piel verde azulada agrietada |
| Mecánicas de Resident Evil para el juego | Salas seguras, recursos escasos, puzles y llaves, defensa de emergencia |

## Tanda 20 · Estilo de pixel art
| Pregunta | Decisión |
|---|---|
| Vista | Se mantiene la **isométrica** (la demo lateral solo era una prueba) |
| Rasgos de *Into the Pit* | Caras grandes y expresivas, texturas sucias con tramado, contorno grueso |
| Tamaño de personajes | **24 × 36 px** |
| Formato de las pruebas | Imágenes fijas, no demos (primera: `arte/hoja_personajes.png`) |

## Tanda 21 · Ajustes de la hoja de personajes
| Pregunta | Decisión |
|---|---|
| Detalle | Ojos menos abiertos, que los personajes no parezcan tan «kawaii» |
| Formato | Una imagen por personaje (`arte/personaje_*.png`); la hoja conjunta anterior queda como `hoja_personajes_v1.png` |

## Tanda 22 · Proporciones
| Pregunta | Decisión |
|---|---|
| Proporciones | Menos chibi: cabeza más pequeña, cuerpo y piernas más largos |
| Caras | Más delgadas, con mentón |
| Pelo | Mejor trabajado: volumen, mechones y brillos |

## Ronda 23 — Personajes "más chulos", estilo Into the Pit
- Nuevas hojas de personaje a **40×64 px** (antes 24×36): ojos con párpado e iris, nariz y boca con sombra, mechones de pelo, ropa con textura, contorno de 1 px y líneas interiores.
- 5 vistas isométricas (S, SE, E, NE, N) + 6 expresiones.
- **Pendiente de confirmar:** subir el tamaño del sprite en el juego a 40×64 (afecta escala de tiles y cámara).

## Ronda 24 — Principales dibujados a mano
- Jason, Danny y Carla: cabeza dibujada a mano píxel a píxel en las 5 vistas (mapas en `docs/arte/generador_hoja_personajes.html`).
- Pelo de lado y de espalda hecho de mechones que salen de la coronilla; cuello corto y postura recta de lado.
- Jason: tupé ochentero, mandíbula marcada, media sonrisa. Danny: corte tazón rubio, ojos verdes, sin gafas; camiseta azul de rayas y vaqueros claros (hoja hecha sobre la de Jason: `docs/arte/modelo2/animaciones/danny.py`). Carla: melena oscura con raya al lado, walkman.
- Kevin, Ray, Dot y Mercer se quedan como están (cabeza generada por código): aprobados.

## Ronda 25 — Modelo 2 de personajes y vista lateral
- Se adopta el modelo de personajes del usuario (chibi detallado, 24×46 aprox.), corregido: `docs/arte/modelo2/corregido.png`.
- **El mapa se verá de lado** (estilo Into the Pit): hace falta perfil real. Sustituye a la vista isométrica para la exploración.
- Animaciones por personaje (Jason, Kevin, Carla), 25 fotogramas por dirección: reposo 4, andar 8, correr 8 (con brazos), sentarse 2, acción 3. Direcciones: frente, espalda, perfil derecha, perfil izquierda.
- La rubia queda fuera por ahora.

## Ronda 26 — Capítulo 1 (revisión con las mejoras propuestas por ChatGPT)
| Pregunta | Decisión |
|---|---|
| Regla del Rezagado | **Las dos a la vez**: solo se mueve a oscuras (cortes de luz o zonas sin luz) **y** cuando no lo miras. Con luz estable, quieto |
| Primera criatura | El Rezagado del Día 1 se queda como susto breve; **la Estática es la primera criatura jugable, en el Día 2** |
| Estructura del Día 2 | Horario con tramos libres: 08:00 Tommy enfermo · 11:00 se forma la pandilla · 15:00 investigación libre · 20:00 preparativos · 00:00 Tommy sale sonámbulo y hay apagones · 03:33 rescate |
| Día desperdiciado | La noche llega igual y el rescate siempre se puede intentar, pero con menos objetos, aliados y rutas |
| Finales del rescate | 4: salvado · salvado con pérdida · perdido · perdido pero con información sobre Pip |
| Noche del rescate | **Toda la pandilla junta**, siguiendo a Tommy; se cambia de personaje sobre la marcha |
| Misiones | Varias soluciones según el personaje (p. ej. Canal 9: Kevin por un conducto, Danny arregla la puerta, Carla encuentra el código) |
| Mecánicas nuevas del cap. 1 | Electricidad (circuitos y cuadros de luz) · radio (buscar frecuencias) · expediente (unir fotos, nombres y fechas) |
| Miedo alto | Efectos sin quitar control: siluetas falsas, respiración, distorsión, más ruido y peor escondite. Los controles nunca fallan |
| COMET RUN | Minijuego jugable de 1-2 min con récords y recompensa |
| Arreglos previos | Pausa real de criaturas · clima y reloj solo en menú de desarrollador · guardado por días y puntos seguros · mochilas individuales |
| Orden de trabajo | 1) mapa de lado con sprites nuevos · 2) arreglos + Rezagado · 3) electricidad, radio y Estática · 4) Día 2 completo |
