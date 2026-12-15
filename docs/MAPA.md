# Mapa de Ashford Falls · Diseño del pueblo

> Documento de diseño del mapa. Respeta la [Biblia](BIBLIA.md) y las [Reglas](REGLAS.md); si algo choca, mandan ellas.
> Lo marcado *(provisional)* es invención nueva, cambiable sin romper nada.
> Mapa visual: [`ejemplos/mapa/index.html`](ejemplos/mapa/index.html). Los números (1-12) y las letras de las compuertas (A-E) coinciden con los de esta página.

## 0. Cómo se lee este mapa (vista lateral 2.5D)

El juego pasa a **vista lateral en pixel art con una banda de profundidad caminable** (como una aventura de desplazamiento lateral: el personaje anda a izquierda y derecha y puede subir o bajar un poco dentro de la acera). Por eso el pueblo no es una cuadrícula, sino una **red de escenas laterales** conectadas:

| Símbolo | Tipo de salida |
|---|---|
| ← / → | Borde de la escena: sigue la calle |
| ↑ | Puerta o paso hacia el fondo (entrar en un edificio, un callejón) |
| ↓ | Bajar: alcantarilla, sótano, escalera, orilla |
| ⇡ | Trepar (solo Kevin, o todos cuando Kevin baja una cuerda o una escalera) |
| ⌁ | Entrada por la señal (solo a las 3:33) |

Cada zona es un **grupo de 3-6 escenas**. El mapa del pueblo (el de la página visual) es el que se ve en el cambio de personaje, cuando la cámara sube sobre los tejados.

---

## 1. Geografía y agua

### El valle
- **Ashford Falls está en la terraza alta del valle**, en la ladera norte. Las calles bajan suavemente hacia el sur.
- Al norte, bosque de abetos y montes. Al **noreste**, la **Colina del Canal 9**, el punto más alto, con la antena.
- Al **oeste** baja el **río Ashford** *(provisional)* desde las montañas y salta por **la cascada** (las *falls* que dan nombre al pueblo) hasta el fondo del valle.
- Al **sur**, el fondo del valle es el **embalse**. Bajo el agua, el **pueblo viejo** de 1934. La sequía lo ha dejado en mínimos: hay un cinturón de **barro agrietado** en la orilla y asoma el **campanario de la iglesia**.
- Al **sureste**, la **presa** cierra el valle. Por debajo sale el río hacia el resto del condado.
- Al **este**, entre el pueblo y el bosque, el **Parque Fairhaven**, con su noria parada.

### El acueducto: canon nuevo
En 1934 **Elias Dalton** no se limitó a cerrar el valle con una presa. Construyó un sistema completo, el **Acueducto Dalton** *(provisional)*:

1. **La Toma** *(provisional)*: un azud de piedra arriba de la cascada que **desvía parte del río** hacia el pueblo.
2. **Los Trece Arcos** *(provisional)*: el acueducto elevado de piedra que cruza el pueblo de noroeste a sureste, **pasando por encima de la Calle Mayor**.
3. **La Casa de Compuertas** *(provisional)*: un edificio de piedra que **reparte el agua** en tres ramas: la del oeste (canales de la Calle Mayor y de Elm), la Escalera de Agua y la de Fairhaven.
4. **Los canales abiertos** (acequias de piedra con rejillas) que corren junto a las aceras.
5. **La Escalera de Agua** *(provisional)*: una bajada en cascada de escalones de piedra por la ladera hasta la orilla.
6. **El Conducto Bajo** *(provisional)*: el último tramo, que **entra en el embalse** y sigue bajo el agua por la antigua calle mayor del pueblo viejo **hasta la cripta de la iglesia hundida**.

**Por qué lo hizo (lore):** el sello no es solo «mucha agua encima». Elias descubrió que **el agua quieta no sella: tiene que correr**. El acueducto mantiene una corriente que entra sin parar en la cripta donde duerme Pip. Por eso en cada uno de los Trece Arcos hay una **clave de piedra tallada con un sigilo** de 1934 (trece, uno por cada niño desaparecido en 1910).

**Por qué se rompe el sello en 1986:**
- La **sequía** deja el río bajo: la Toma apenas desvía agua, el acueducto va casi **seco** y el embalse baja.
- Los **Vigilantes** han ido **picando los sigilos** de algunas claves durante años (cuatro de trece están dañados al empezar el juego *(provisional)*).
- Sin corriente y con el campanario al aire, Pip despierta.

**Recorrido del agua (siempre cuesta abajo, por gravedad):**
río → **Toma** (A) → **Trece Arcos** → **Casa de Compuertas** (B) → canales de la Calle Mayor y de Elm Street / **Escalera de Agua** / rama de Fairhaven (C) → embalse → **Conducto Bajo** → cripta de la iglesia → **presa** (D) → río.
Por debajo, las **alcantarillas** recogen la lluvia de las calles y la vierten al embalse.

---

## 2. Las zonas

Resumen rápido (los números son los del mapa visual):

| # | Zona | Se abre en | Sala segura |
|---|---|---|---|
| 1 | Calle Mayor (centro) | Cap. 1 | Rewind Video, Dot's Diner (hasta el Cap. 3) |
| 2 | Barrio residencial · Elm Street | Cap. 1 | Casa de cada jugable |
| 3 | Biblioteca municipal | Cap. 1 | Sala de lectura (base de Carla) |
| 4 | Comisaría (Oficina del Sheriff) | Cap. 1 (vestíbulo) / Cap. 2 | — |
| 5 | Escuela | Cap. 1 | — |
| 6 | Museo y explanada de la Feria | Cap. 2 | — |
| 7 | Parque Fairhaven | Cap. 2 | Taquilla vieja (tras restaurar la luz) |
| 8 | Colina del Canal 9 | Cap. 1 (falda) / Cap. 4 (cumbre) | Casa de Whitaker |
| 9 | La presa y el acueducto | Cap. 2 (arcos) / Cap. 3 (presa) | Caseta del guarda |
| 10 | El embalse y el pueblo hundido | Cap. 3 | — |
| 11 | Alcantarillas y conductos | Cap. 1 (tramo) / Cap. 3 | — |
| 12 | El Canal Muerto | Cap. 2 / Cap. 4 | — |

---

### 1 · Calle Mayor (centro)
*En el código se llama «Calle Principal».* El corazón del pueblo y la escena del Día 1.

- **Qué hay**: Ferretería de Gus, **Rewind Video**, **Dot's Diner**, **Galaxy Arcade**; enfrente, el parquecillo con bancos (el banco de la señora Holloway), el tablón de la Feria, la **cabina de teléfono** y la boca de incendios. Farolas (la del diner parpadea). El canal abierto corre por la acera sur, con rejillas.
- **El Arco de la Calle Mayor** *(provisional)*: uno de los Trece Arcos cruza la calle por encima, al este del arcade. Es la imagen del pueblo: el neón del Galaxy reflejado en la piedra.
- **Las vallas «DESVÍO POR ELM STREET»**: **obras del canal**. La sequía agrietó la tierra y se hundió un tramo del conducto de 1934 bajo la calzada. Hay un socavón tapado con tablones: en el Cap. 1 es la primera entrada a las alcantarillas.
- **Escenas**:
  1. *Calle Mayor oeste* (ferretería, Rewind Video, ranchera de Ray) ← Barrio residencial · → centro · ↑ tiendas · ↓ socavón de las obras.
  2. *Calle Mayor centro* (diner, parquecillo, cabina) ← oeste · → este · ↑ Dot's Diner · ↑ Plaza (Biblioteca y Comisaría).
  3. *Calle Mayor este · el Arco* (Galaxy Arcade, el Arco) ← centro · → Museo · ↑ arcade · ⇡ escalera de mantenimiento del Arco (Kevin). *En el juego: el arcade está en el centro y aquí hay ACE TV & Radio, Pawn & Loan y The Spillway (ver [`EN_EL_JUEGO.md`](EN_EL_JUEGO.md)).*
  4. Interiores: Rewind Video (tienda + trastienda), Dot's Diner, Galaxy Arcade (+ sótano), Ferretería de Gus.
- **Quién**: Ray y Jason (Rewind Video), Dot, Gus, Kevin (pasa las tardes en el arcade), la señora Holloway (banco, por la mañana), peatones.
- **Salas seguras**: **Rewind Video** (baúl común en la trastienda). **Dot's Diner** hasta que en el Cap. 3 se descubre que Dot es Vigilante: entonces deja de serlo (y su baúl se vacía *(provisional)*).
- **Criaturas**: de día, nada (algún vecino con la mirada perdida). De noche, **Rezagados** en los tramos de farolas que parpadean. A las 3:33, **Estática** en la cabina y en las pantallas del arcade. Con lluvia (Cap. 3), **Ahogados** por el canal de la acera sur y las rejillas; la acera norte, más alta, queda seca.
- **Puzles y llaves**: cuadro eléctrico de la calle (encender o apagar tramos de farolas); llave del sótano del arcade (Kevin); el récord de R.V. en las máquinas.
- **Conexiones**: Barrio (oeste), Plaza (norte), Museo (este), alcantarillas (abajo), paseo del acueducto (arriba).

### 2 · Barrio residencial · Elm Street
La calle del desvío. Casas de madera con porche, buzones, garajes y patios traseros que dan al canal.

- **Casas**:
  - **Casa de los Dalton** (Karen y Jason), alquilada y medio vacía, con cajas de la mudanza.
  - **Casa de Kevin** y de su hermano pequeño (el próximo nombrado).
  - **Casa de Danny** con su **garaje-taller** (base de Danny).
  - **Casa de Carla** (con su radio en el cuarto).
  - **Casa de los Briggs** (Tommy) y **de los Miller** (Max, el labrador).
- **El canal de Elm** *(provisional)*: recibe el agua del canal de la Calle Mayor y baja por el centro de la calle, entre dos aceras, con pasarelas de tablas delante de cada casa. Al final de la calle **cae por la ladera hasta la orilla del embalse**.
- **Escenas**:
  1. *Elm Street alta* (Dalton, Kevin) ← Escuela (bajo los arcos) · → Calle Mayor · ↓ Elm baja · ↑ casas.
  2. *Elm Street baja* (Danny, Carla, Briggs, Miller) ↑ alta · ↓ sendero de la ladera hasta la orilla del embalse · ↑ casas y garajes.
  3. *Patios traseros*: vallas, tendederos, el canal por detrás. Ruta de sigilo de Kevin entre casas.
- **Quién**: las familias de la pandilla; Karen (por la tarde y la noche).
- **Salas seguras**: **la casa de cada jugable** (cada una con baúl; los baúles están conectados como en Resident Evil *(provisional)*). El **garaje de Danny** tiene además el banco de trabajo para combinaciones avanzadas.
- **Criaturas**: de noche, **Sonámbulos**: los nombrados salen de casa y **siguen el agua cuesta abajo** por el canal de Elm hacia el embalse. A las 3:33, **Estática** en las teles de los salones. Con lluvia, **Ahogados** en el canal central: hay que ir por los porches.
- **Puzles y llaves**: guiar al sonámbulo por las aceras secas; cerrar la rama oeste en la Casa de Compuertas para dejar el canal seco; ventanas de Kevin.
- **Conexiones**: Calle Mayor (centro de la calle), Escuela (norte, pasando bajo los arcos), orilla del embalse (sur, por la ladera).

### 3 · Biblioteca municipal
Edificio de ladrillo de 1935 en la **Plaza del Condado** *(provisional)*, al norte de la Calle Mayor.

- **Qué hay**: sala de lectura, hemeroteca con microfichas del *Courier*, sótano de archivo con **los planos originales del acueducto y la presa** (firmados por Elias Dalton) y un mapa grande del pueblo viejo.
- **Escenas**: *Plaza del Condado* (fuente seca del acueducto, estatua de Elias Dalton con la cara picada *(provisional)*) → Comisaría · ↓ Calle Mayor · ↑ Biblioteca. *Sala de lectura* → hemeroteca · ↓ archivo. *Archivo del sótano*.
- **Quién**: Carla (su base) y la bibliotecaria *(sin nombre)*.
- **Sala segura**: **la sala de lectura**, de día y de noche, mientras Carla tenga la llave.
- **Criaturas**: de noche, Rezagados en el archivo (luces de tubo que parpadean). La radio de la recepción: Estática a las 3:33.
- **Puzles y llaves**: Carla **cruza los planos del acueducto con el diario de Elias** para descifrar los trece sigilos y el orden de las compuertas. La microficha del 14 de agosto de 1979, a la que le falta un fotograma (Jorge Thomen).
- **Conexiones**: Plaza (Comisaría), Calle Mayor, alcantarillas (el archivo inundable del sótano conecta con el Conducto Bajo en el Cap. 3).

### 4 · Comisaría (Oficina del Sheriff)
En la misma plaza, frente a la biblioteca.

- **Qué hay**: vestíbulo, despacho de Mercer, calabozos, **sala de pruebas** (el expediente de Fairhaven, la denuncia de Max) y el garaje con el coche patrulla.
- **Escenas**: *Vestíbulo* ↓ plaza · → despachos. *Despachos y sala de pruebas* ↑ calabozos · ↓ garaje. *Garaje* (rejilla de ventilación → alcantarillas, solo Kevin).
- **Quién**: el agente Hank Mercer, el sheriff *(sin nombre)*, un ayudante.
- **Sala segura**: ninguna. Mientras Mercer vive, su despacho es un sitio con aliado (baja el miedo), pero no tiene baúl.
- **Capítulo**: vestíbulo en el Cap. 1; resto en el Cap. 2 (con la confianza de Mercer o colándose con Kevin). Tras la muerte de Mercer (final del Cap. 2), la comisaría se vuelve **hostil**: el sheriff colabora con los Vigilantes *(provisional)*.
- **Criaturas**: humanos (Vigilantes) en el Cap. 3-4. Estática en la radio policial.
- **Puzles y llaves**: la **llave de la sala de pruebas**; el registro de llamadas de «luces en el embalse».
- **Conexiones**: plaza, alcantarillas (por el garaje), Calle Mayor.

### 5 · Escuela
Escuela del condado (primaria y secundaria), al noroeste, entre los patios de Elm y el bosque.

- **Qué hay**: aulas, gimnasio, cafetería, despacho del director, campo de béisbol y la parada del autobús. **Un tramo de los Trece Arcos pasa por detrás del campo**: los críos lo llaman «el puente» y está prohibido subir.
- **Escenas**: *Fachada y parada* ↓ Elm · ↑ pasillos. *Pasillos y aulas* → gimnasio. *Gimnasio* (focos que parpadean). *Campo y arcos* ⇡ paseo del acueducto.
- **Quién**: alumnos (Kevin, Danny y Carla de día), profesores. Tommy Briggs «enfermo» en el Día 2.
- **Criaturas**: de día, los **nombrados** en clase: ausentes, dibujan agua. De noche, **Rezagados** en el gimnasio.
- **Puzles y llaves**: la sala de audiovisuales (tele con vídeo: Estática); el expediente de Tommy; la llave del cuarto del conserje (escalera larga para los arcos).
- **Conexiones**: Barrio (sur), paseo del acueducto, bosque hacia la Toma.

### 6 · Museo y explanada de la Feria
Al este de la Calle Mayor, junto al Arco. Edificio de columnas con cúpula y telescopio.

- **Qué hay**: salas del pueblo (maqueta del **pueblo viejo antes de 1934**, herramientas de la presa, retrato de Elias Dalton), sala del cometa, cúpula con telescopio, despacho del **Dr. Ashby** y un **sótano ritual** de los Vigilantes. Delante, la **explanada** donde se monta la **Feria del Cometa** (sábado 5 de abril).
- **Escenas**: *Explanada* (casetas, telescopios) ← Calle Mayor este · → camino de Fairhaven · ↑ museo. *Salas* ↑ cúpula · ↓ sótano. *Sótano de los Vigilantes* (Cap. 3).
- **Quién**: Dr. Ashby, guías, los Vigilantes en la Feria.
- **Criaturas**: de día, ninguna (vigilancia humana). De noche, Estática en la sala audiovisual y Rezagados en las salas oscuras.
- **Puzles y llaves**: la **llave del cometa** (simbología de los Vigilantes); la maqueta del pueblo viejo indica dónde está la cripta; el cincel con restos de piedra de los sigilos en el despacho de Ashby (prueba de quién los pica).
- **Conexiones**: Calle Mayor, Parque Fairhaven, Colina del Canal 9 (carretera).

### 7 · Parque Fairhaven
Parque de atracciones cerrado desde 1979, al este, junto al bosque. Va a ser demolido.

- **Qué hay**: entrada con arco de bombillas, **noria** parada, coches de choque, puestos, el carrusel y **El Túnel**, que **era una atracción de barcas**: un canal de agua alimentado por una rama del acueducto. Lo vaciaron en 1979; desde entonces se recorre a pie por el cauce seco.
- **Escenas**: *Entrada y taquilla* ← Museo · → avenida. *Avenida* (noria, carrusel) ↑ El Túnel · ⇡ noria (Kevin, vista del pueblo). *El Túnel* (cauce, decorados, la sala del ritual) ⌁ Canal Muerto. *Valla trasera* → bosque y carretera del Canal 9.
- **Quién**: nadie. Obreros de la demolición de día (Cap. 2). Los padres de los 7 pegan carteles en la valla.
- **Sala segura**: la **taquilla vieja**, después de restaurar el generador.
- **Criaturas**: de noche, **Rezagados** (el apagón del clímax del Cap. 2). Ecos de **los 7 de Fairhaven**. Con lluvia (Cap. 3), el canal de El Túnel **se vuelve a llenar** y entran Ahogados.
- **Puzles y llaves**: el **generador** y el **proyector de Fairhaven**; la canción del parque; la compuerta del Túnel (C).
- **Conexiones**: Museo, bosque, Colina del Canal 9, Canal Muerto.

### 8 · Colina del Canal 9
Al noreste, el punto más alto. Carretera en curvas entre abetos.

- **Qué hay**: en la falda, la **casa del Sr. Whitaker**. Arriba, la **emisora del Canal 9**, abandonada desde 1962 (estudio con decorado infantil, sala de control, archivo de cintas), y la **antena** con su luz roja, que vuelve a parpadear.
- **Escenas**: *Falda · casa de Whitaker* ← Fairhaven/Museo · ↑ casa · → carretera. *Curvas del bosque*. *Explanada de la emisora* ↑ estudio. *Estudio y control* ⌁ Canal Muerto. *La antena* ⇡ (escalada final, Cap. 4).
- **Quién**: Whitaker. En el Cap. 4, los Vigilantes la custodian.
- **Sala segura**: **la casa de Whitaker** (si la relación es buena).
- **Capítulo**: la falda y la explanada en el Cap. 1 (investigar la antena desde fuera); el interior y la antena en el Cap. 4.
- **Criaturas**: Estática en todo el edificio, Rezagados en el estudio, Vigilantes en el Cap. 4.
- **Puzles y llaves**: la **llave con el logo del Canal 9**; reparar la antena (minijuego); emitir la contraseñal.
- **Conexiones**: Museo, Fairhaven, bosque.

### 9 · La presa y el acueducto
La obra de Elias Dalton: la zona es **una línea** que recorre el pueblo de punta a punta.

- **Qué hay**:
  - **La Toma** (noroeste): azud sobre la cascada, con la **compuerta maestra** (A) y una placa: «E. DALTON · 1934».
  - **Los Trece Arcos**: el acueducto elevado. Encima, el canal de piedra (el *paseo del acueducto*) se puede recorrer cuando está seco.
  - **La Casa de Compuertas** (B), en la ladera, al sur de la Calle Mayor.
  - **La Escalera de Agua**, bajando hasta la orilla.
  - **La presa** (sureste): coronación, torre de maniobras, aliviadero, **compuertas de la presa** (D) y la entrada a las **galerías**.
  - **La caseta del guarda**: donde trabajaba el **abuelo de Danny**. Dentro, sus cuadernos.
- **Escenas**: *La Toma y la cascada* · *Paseo del acueducto* (3 tramos: Escuela, Calle Mayor, ladera) · *Casa de Compuertas* · *Escalera de Agua* · *Coronación de la presa* · *Torre de maniobras* ↓ galerías.
- **Sala segura**: **la caseta del guarda** (Cap. 3).
- **Capítulo**: el paseo del acueducto y la Casa de Compuertas en el Cap. 2 (Kevin descubre el paseo); la Toma, la presa y la caseta en el Cap. 3.
- **Criaturas**: con lluvia, **Ahogados** en todo tramo con agua. En seco, nada: el paseo seco es el **camino más seguro** de noche. Rezagados en la torre de maniobras (luces de obra).
- **Puzles y llaves**: los **trece sigilos**; las compuertas A, B y D; la **llave de la presa** (en la caseta, con el símbolo de la presa).
- **Conexiones**: casi todo: Escuela, Calle Mayor, Barrio, embalse, alcantarillas.

### 10 · El embalse y el pueblo hundido
El fondo del valle. En mínimos por la sequía.

- **Qué hay**: la **orilla de barro agrietado**, el embarcadero viejo, barcas varadas, y en el agua el **campanario** de la iglesia. Al bajar el nivel (compuerta D) asoman **los tejados y la calle mayor del pueblo viejo**, y el **último tramo de los Trece Arcos sale del agua como un camino de piedra que lleva al campanario**.
- **Escenas**: *Orilla y embarcadero* ← Escalera de Agua · → presa. *El lodazal* (calles del pueblo viejo entre charcos). *El acueducto hundido* (sobre los arcos, hasta el campanario). *Campanario* ↓ *iglesia inundada* ↓ *cripta* (el sello).
- **Quién**: nadie. Pescadores de día al principio del Cap. 3; los Sonámbulos de noche.
- **Criaturas**: el **territorio de los Ahogados**: con lluvia salen de cada charco del lodazal. Los **Sonámbulos** llegan aquí. En el Cap. 4, la **forma real de Pip** bajo el embalse.
- **Puzles y llaves**: bajar el nivel lo justo para llegar al campanario sin romper más el sello; la campana (el ruido rompe una desaparición); el **diario de Elias** en la sacristía.
- **Conexiones**: Escalera de Agua, sendero de Elm Street, presa, galerías, alcantarillas (los desagües vierten aquí).

### 11 · Alcantarillas y conductos (subsuelo)
Tres capas, de más nueva a más vieja:

1. **Colectores pluviales** (años 50): ladrillo, estrechos, bajo la Calle Mayor y Elm. Rejillas, registros y tubos por los que **solo cabe Kevin**.
2. **El Conducto Bajo de 1934**: piedra, abovedado, con sigilos en las paredes. Va de la Casa de Compuertas al embalse.
3. **Galerías de la presa**: túneles de servicio de Elias que salen de la torre de maniobras y llegan, por debajo del embalse, **hasta la cripta de la iglesia**.

- **Escenas**: *Socavón de las obras* · *Colector de la Calle Mayor* (sótano del arcade, garaje de la comisaría) · *Colector de Elm* · *Cámara de las válvulas* (E) · *Conducto Bajo* · *Galerías* · *Desagüe al embalse*.
- **Capítulo**: el socavón y el colector de la Calle Mayor en el Cap. 1 (una escapada de Kevin); el resto en el Cap. 3.
- **Criaturas**: en seco, **Rezagados** (todo depende de la linterna: si parpadea por falta de pilas, avanzan). Con lluvia, el agua sube y llegan los **Ahogados**: hay que ir por las cornisas secas. Estática en los teléfonos de servicio de las galerías.
- **Puzles y llaves**: la **cámara de válvulas** (E); cornisas y repisas secas; walkies de Danny para coordinar a quien está arriba y abajo.
- **Conexiones**: Calle Mayor, Comisaría, Biblioteca, Barrio, Casa de Compuertas, embalse, presa.

### 12 · El Canal Muerto (el otro lado)
Un plató infinito de programa infantil dentro de la señal. **Siempre son las 3:33.**

- **Qué hay**: el **plató de la Hora del Sueño** (sofá, gradas de niños de cartón, focos y cámaras sin operador) y, alrededor, **decorados de cartón** del pueblo: la Calle Mayor, Fairhaven, la casa de los Dalton… y el **acueducto de cartón**, cuyo «agua» es papel de celofán azul que se mueve con un ventilador. Siguiendo ese acueducto se llega al **telón del fondo**: el pueblo viejo pintado, la puerta hacia Pip.
- **Entradas** ⌁: el vídeo de la trastienda de Rewind Video, El Túnel de Fairhaven y el estudio del Canal 9, siempre a las 3:33.
- **Quién**: la Señorita Pip (presentadora), **los 7 de Fairhaven**, **Jorge Thomen**, quizá Ruth Ann Pruitt.
- **Capítulo**: primera entrada en el Cap. 2 (El Túnel); exploración completa en el Cap. 4.
- **Criaturas**: los 7 (ayudan o atacan), Estática en cada monitor, la propia Pip.
- **Puzles y llaves**: los decorados son copias del pueblo con detalles cambiados (lo que está mal aquí es la pista allí); los juegos de 1979 de los niños.
- **Conexiones**: solo por la señal. Salir te devuelve a la entrada usada.

---

## 3. La red de agua

La red de agua es **un mapa dentro del mapa**: el de los Ahogados. Se ve en el mapa visual con la opción «Red de agua».

### Tramos

| Tramo | Tipo | Dónde | Notas |
|---|---|---|---|
| La Toma | Azud + compuerta A | Noroeste, sobre la cascada | Corta o abre el agua de todo el acueducto |
| Los Trece Arcos | **Elevado** | Toma → Escuela → Calle Mayor → ladera | 13 claves con sigilos. Encima, canal de piedra transitable en seco |
| Casa de Compuertas | Repartidor B | Ladera sur, junto al último arco | Reparte entre 3 ramas: oeste, Escalera y Fairhaven |
| Canal de la Calle Mayor | **Abierto** (rama oeste) | Acera sur | Rejillas a las alcantarillas; desemboca en el canal de Elm |
| Canal de Elm | **Abierto** (rama oeste) | Centro de Elm Street | Pasarelas de tablas; cae por la ladera al embalse |
| Rama de Fairhaven | **Enterrada**, luego abierta | Bajo la explanada del Museo hasta El Túnel | Compuerta C, cerrada desde 1979 |
| Escalera de Agua | **Abierto en cascada** | Ladera hasta la orilla | Una de las rutas de los Sonámbulos (la otra es el canal de Elm) |
| Colectores pluviales | **Subterráneo** | Bajo las calles | Válvulas E |
| Conducto Bajo | **Subterráneo / sumergido** | Compuertas → embalse → cripta | El corazón del sello |
| Galerías de la presa | **Subterráneo** | Presa → cripta | Túneles de servicio |
| Presa | Compuertas D | Sureste | Suben o bajan el nivel del embalse |

### Compuertas *(nombres provisionales)*

- **A · Compuerta maestra de la Toma**: abre o cierra el agua de todo el acueducto. Cerrarla seca el pueblo (seguro frente a Ahogados), pero **deja el sello sin corriente**: Pip se fortalece. Abrirla es lo que pide Elias en su diario.
- **B · Repartidor de la Casa de Compuertas**: tres volantes (rama oeste: Calle Mayor y Elm; Escalera de Agua; rama de Fairhaven). Solo hay agua para **dos ramas a la vez** *(provisional)*: hay que elegir qué zona queda mojada.
- **C · Compuerta del Túnel**: llena o vacía el cauce de El Túnel de Fairhaven.
- **D · Compuertas de la presa** (aliviadero y desagüe de fondo): bajan el embalse para llegar al pueblo viejo, a costa de debilitar el sello. Hay que volver a subirlo.
- **E · Cámara de válvulas**: abre o cierra los colectores pluviales bajo la Calle Mayor y Elm.

### Reglas del agua

1. **Estados de cada tramo**: *seco*, *charcos*, *corriente* e *inundado*. El estado depende de la lluvia y de las compuertas.
2. **Los Ahogados solo salen con lluvia** y **solo se mueven por agua conectada**: un charco que toca una cuneta que da a una rejilla es un camino. **Un hueco seco los para.** (Canon de `REGLAS.md`.)
3. **Lo alto y lo seco es seguro**: porches, aceras altas, tejados, el paseo del acueducto cuando está seco, las cornisas de las alcantarillas.
4. **Secar el camino**: sal, fuego y lonas (canon), y además **cerrar una compuerta** para vaciar un canal. Abrirla hace lo contrario: puede crear un camino para ellos… o cortar el paso a un Vigilante.
5. **Los sigilos son barreras**: bajo un arco con el **sigilo intacto**, ningún Ahogado puede pasar por el agua. Los arcos con el sigilo picado son agujeros en la barrera. *(provisional)*
6. **Los Sonámbulos siguen el agua que corre cuesta abajo.** Si cierras la rama oeste, el nombrado de Elm busca otro camino al embalse (más largo: más tiempo para salvarlo).
7. **De día y sin lluvia la red es solo paisaje** (y atajos para Kevin).

### Puzles de agua

- **Los trece sigilos**: Carla descifra el sigilo correcto en los planos de la biblioteca; Danny fabrica una plantilla y un cincel; Kevin trepa hasta la clave. Cada sigilo restaurado cierra rutas a los Ahogados y **suma al sello** (variable para el final «El sello»).
- **El repartidor (B)**: un puzle de caudal. Elegir qué dos ramas llevan agua decide qué zonas son seguras esta noche de lluvia.
- **Bajar el embalse (D)**: hay que bajarlo lo justo para que asome el acueducto hundido y volver a subirlo antes del amanecer.
- **Kevin en los arcos**: escaleras de mantenimiento oxidadas (algunas rotas) en cada pilar. Kevin sube, recorre el paseo y **baja una cuerda** para los demás: atajo permanente.
- **El Túnel con agua (C)**: llenar el cauce mueve las barcas viejas (Cap. 2) y abre la sala del ritual; vaciarlo deja ver lo que quedó en el fondo.

---

## 4. Progresión

| Capítulo | Se abre | Atajos que se ganan |
|---|---|---|
| **1 · Canal 9** | Calle Mayor, Barrio (Elm), Biblioteca, vestíbulo de la Comisaría, Escuela, falda de la Colina del Canal 9, socavón y colector de la Calle Mayor | Patios traseros de Elm (Kevin); colector arcade → socavón |
| **2 · Fairhaven** | Museo y Feria, Parque Fairhaven, Comisaría completa, paseo del acueducto y Casa de Compuertas, primera entrada al Canal Muerto | **Cuerda de Kevin en el Arco de la Calle Mayor** (paseo del acueducto); valla trasera de Fairhaven → carretera del Canal 9 |
| **3 · Embalse** | La Toma, la presa y la caseta del guarda, Escalera de Agua completa, el embalse y el pueblo hundido, todo el subsuelo | Garaje de la comisaría → colectores; archivo de la biblioteca → Conducto Bajo; galerías de la presa → cripta |
| **4 · El 11 de abril** | Emisora y antena del Canal 9, Canal Muerto completo, la forma real de Pip | Vídeo de Rewind Video ⌁ Canal Muerto a voluntad (a las 3:33) |

**Salas seguras que cambian**: Dot's Diner deja de ser segura en el Cap. 3; la comisaría se vuelve hostil tras la muerte de Mercer; la casa de Whitaker depende de la relación.

**Cambio de personaje**: el mapa del pueblo es lo que se ve cuando la cámara sube. Las rutas se pensaron para misiones en paralelo: Kevin en los arcos, Danny en la Casa de Compuertas, Carla en la biblioteca con los planos y Jason en la orilla siguiendo la señal.

---

## 5. Preguntas abiertas para el autor

1. **Sentido del agua**: aquí el acueducto **trae** agua del río al pueblo y la **lleva** al embalse (por gravedad, porque el pueblo está más alto). ¿O preferías que saliera **de la presa** hacia el pueblo? Eso obligaría a meter bombas o una presa más alta.
2. **Los sigilos como barrera** a los Ahogados (regla 5): ¿te gusta o complica demasiado la regla «se mueven por el agua»?
3. ¿Cerrar la **compuerta maestra** (pueblo seco y seguro, pero sello débil) debe ser una **decisión con peso en el final**?
4. ¿Los Ahogados salen **también sin lluvia** en las zonas siempre inundadas (cripta, galerías), o solo con lluvia, como dice el canon?
5. Nombres: **Acueducto Dalton**, **los Trece Arcos**, **la Toma**, **Casa de Compuertas**, **Escalera de Agua**, **Conducto Bajo**, **Plaza del Condado**, **río Ashford**. ¿Los dejamos?
6. ¿**El Túnel** de Fairhaven era una atracción de barcas sobre agua del acueducto?
7. ¿Dónde vive cada uno exactamente? (Propuesta: todos en Elm Street; ¿Carla en otra calle, por ser mayor?)
8. ¿El sheriff es Vigilante, o la comisaría solo se queda sin aliado al morir Mercer?
9. ¿Hace falta una **gasolinera o salida del pueblo** (carretera del condado) como límite visible del mapa?
