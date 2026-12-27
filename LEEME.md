# Valdebruma · Las doce y uno

## Instalar o actualizar

Conserva una copia del juego anterior. Sustituye index.html y server.js juntos y reinicia el servidor. Desde la carpeta del juego, con Node.js instalado, ejecuta `npm ci` y después `npm start`. Abre http://localhost:3000 en tu navegador. El servidor también admite la variable PORT.

Los héroes se guardan en el navegador. Usa el mismo perfil, protocolo, dominio y puerto de tu partida anterior para conservarlos. Un cambio de dirección crea un almacenamiento distinto. El servidor comparte combate y presencia, pero no sincroniza las partidas entre dispositivos. Los personajes anteriores conservan sus misiones. Se mantiene la XP acumulada. Si vienes de una versión anterior a Islas del Vendaval, la curva de experiencia y las misiones pendientes pueden reducir el nivel visible.

## Las doce y uno

Ve hacia el este desde las Peñas del Viento para entrar en Liria por la línea del tranvía. Tras completar La última vela, habla con Ada al oeste de la estación. El capítulo incluye 12 etapas, dos jefes y una elección de barrio y equipo. Hay tres historias secundarias disponibles desde el final de Las horas perdidas. Mira las páginas 40 a 42 de la guía.

La cabecera conserva K, T, C y M. Las teclas N y J siguen abriendo Norte y Tablón. En la historia antigua, pulsa M y busca Ruta alternativa en la defensa contra 15 lobos, la limpieza de 15 limos y el paso al trono de 20 esqueletos.

En K se añaden El archivo de las mareas (nivel 26) y El invernadero de hierro (nivel 36). Ambos admiten salas de preparación.

## La última vela

Tras completar Las horas perdidas, abre **M → Historia → La última vela**. Camina al este de Lunaclara y busca a Alba en Candeleda. El soto se conecta al sur con las Peñas del Viento y la Bahía de Cera. Elian y Vera ofrecen encargos secundarios. Consulta las páginas 37 a 39 del manual para las recetas, niveles y soluciones.

Cascos, botas, anillos y amuletos se consiguen como botín, en la tienda o en la forja. Las piezas de tu colección anterior se convierten en objetos individuales. Las que llevabas puestas siguen equipadas y las que no quepan en la mochila quedan en Reserva. Una pieza nueva ocupa su ranura automáticamente si estaba vacía.

Usa **M → Poblados** y acércate con **E** a Tomás para comprar y vender, a Brunilda para fabricar, templar y reciclar, a Marta para construir o a Ada para consultar oficios. También hay puestos de mercado y forja en los demás poblados.

## Actualización de mapa, equipo y grupos

Usa los controles independientes del encabezado. **K** abre Mazmorras, **T** abre Talentos y **C** abre Clan. En **I** tienes seis ranuras. Pulsa una ranura para comparar, equipar o retirar piezas.

La mochila admite hasta 99 unidades por material. Al entrar con un héroe antiguo, las unidades de más pasan al cofre de casa, aunque todavía debas construirlo para retirarlas. Los materiales guardados no se gastan directamente desde el cofre. Usa **E** junto al mueble para guardar o retirar materiales.

En ruta, **Mi montura** permite entrenar únicamente a la equipada. **H** sirve para montar y desmontar. La primera montura se equipa sola. Para cambiar, construye un establo en casa con **Marta en Valdebruma**, acércate a él, pulsa **E** y elige Equipar para el viaje.

Para reunir hasta cinco héroes del mismo servidor, todos deben estar en zona segura y cumplir el nivel de entrada. En **K**, crea una sala y comparte el código de seis caracteres. Los demás lo introducen en **K → Unirme**. Comprobad el punto de inicio antes de marcar Estoy listo. Empezar por el primer jefe reinicia el avance parcial de esa mazmorra. El líder puede iniciar cuando todos estén listos. La preparación es privada y temporal, la mazmorra sigue siendo pública.

Consulta las páginas 34 a 36 del manual para el cofre, el establo y las salas de preparación.

## Las horas perdidas

Tras sellar el acuerdo de La marea de bronce, busca a Mina al sureste de Puerto Vela. Pulsa **M → Historia → Las horas perdidas** para fijar el objetivo. Si ya completaste el acuerdo, al entrar con tu personaje recibes automáticamente una prima única equivalente al coste de un nivel. Si te queda un jefe pendiente, la XP de misiones que no puedas aplicar se guarda en reserva. Puedes verla en **I**.

Los Jardines de cristal, la Caldera de Ursa y el Mar de las Horas se extienden hacia el este desde las tres regiones de La marea de bronce. Hay siete poblados, incluidos Lunaclara y Candeleda. Tras la campaña de Olaf puedes conseguir XP por descubrir esas regiones, dibujar tres vistas y completar Cartas del mañana.

La puerta este de Valdebruma enlaza con el borde oeste de los campos, a la altura del campamento. Sigue la avenida este de Arenalba para salir al oeste del desierto. El acceso desde el desierto se encuentra al oeste, a la altura del poste de Arenalba (45, 1975). Los pasos centrales se han retirado. Si desbloqueaste la caravana, sus dos paradas están junto a las salidas orientales de las ciudades.

La tabla de niveles está en la página 16 de la guía. Las páginas 31 a 33 explican los mapas nuevos, la prima del acuerdo, los dos finales de la historia y las actividades adicionales. Incluyen soluciones.

## Los juramentos

Las páginas 27 a 30 de la guía detallan las cuatro novedades.

- **Mazmorras**. Entra desde una zona segura o pulsa E ante la puerta. La abadía sumergida exige nivel 7 y la fragua del eclipse nivel 15. Ambas se pueden jugar en solitario o en salas abiertas del servidor. Pulsa K para salir. Si un jefe acaba de caer, reaparece en 23 segundos.
- **Talentos**. Recibes un punto por nivel par, incluidos los que ya tenías. Puedes reiniciar los talentos en zona segura.
- **Equipo**. Forja Vigía o reúne Marea y Ascua en las mazmorras. Abre I → Equipo.
- **Clan**. En modo online, pulsa C para abrir Clan. Comparte el código con tus amigos en privado. Todos deben usar el mismo servidor. El juego online no se pausa mientras consultas los menús.

### Datos del servidor

Antes de actualizar, detén el servidor y conserva una copia privada del antiguo clanes.json. La ubicación predeterminada ahora es .valdebruma/clanes.json dentro de la carpeta personal del usuario que ejecuta Node. Si no existen el registro nuevo ni su copia, al iniciar se importa el antiguo clanes.json situado junto a server.js. Si ya hay datos en el destino, no se mezclan ni se sobrescriben. Usa CLAN_FILE para seleccionar expresamente otro archivo, por ejemplo el que usabas en tu anterior instalación.

Se actualiza una copia clanes.json.bak tras cada escritura correcta. Si el principal se pierde o queda ilegible, el servidor intenta recuperarlo al arrancar. La copia protege contra daños del archivo principal, no contra el borrado de la carpeta completa. En alojamientos temporales usa CLAN_FILE con un volumen persistente. Usa un solo servidor por archivo. Mantén en privado ambos archivos, que contienen las invitaciones, miembros, renombre y los últimos 30 mensajes.

Para volver al clan, entra online con el mismo héroe, perfil de navegador, dirección y servidor. El modo solo muestra la última ficha que este personaje recibió en esta versión. Si faltan los datos del servidor, restaura la copia antes de fundar otro clan. Si has perdido el héroe, pide una invitación a otro miembro. El ZIP no incluye datos privados de jugadores.

Cada héroe conserva una credencial en su navegador. No compartas la partida guardada. No hay recuperación de cuentas si se pierden los datos locales. Usa un servidor de confianza y HTTPS con WebSocket seguro para conexiones por Internet. La progresión y parte del combate se calculan en el cliente.

## La marea de bronce

Abre **M** para ver el continente unido y entra en **Poblados** para marcar un destino. Desde Valdebruma, usa la puerta este y cruza el paso del nordeste de los campos hacia la Sierra del Roble. También hay pasos al este de la cripta y del desierto. Desde el este de Arenalba puedes salir directamente al borde occidental del desierto.

Después de completar las 43 etapas de la campana, habla con Lía en Sotoluz. Puedes avanzar La marea de bronce en paralelo a El bronce que canta. El camino del sur enlaza Sotoluz con Cumbre de Cobre y Puerto Vela. Hay mercado y forja en cada plaza.

Abre **Vender** en el mercado o **Reciclar** en la forja. Pulsa **Seleccionar varias**, filtra por tipo y marca piezas. Marcar visibles añade todas las coincidencias sin desmarcar las anteriores. Revisa las piezas ocultas por otros filtros antes de confirmar la venta o el reciclaje. Las piezas equipadas y las reservas quedan fuera del lote.

Las páginas 24 a 26 de la guía describen las nuevas rutas, los dos encargos de Sotoluz, el bestiario oriental y las recompensas de campaña. La página 25 contiene los desenlaces.

## Los caminos del eco

La historia de la campana termina al entregar la victoria a Olaf. Si ya la completaste, busca a Mara junto al lago de Valdebruma. En M puedes seleccionar El bronce que canta. Las patrullas posteriores y las cacerías quedan como encargos opcionales en J. Se conserva el progreso anterior al pausarlos.

Para ir a Nácar a pie, toma el camino al norte de los campos, por la parte occidental. Desde el desierto, busca los faroles en el borde suroeste y atraviesa las salinas hasta el Vendaval. Ona y Biel tienen dos encargos que te llevarán por varias regiones.

Personalizar incluye dos clases y dos razas nuevas. El nigromante invoca tres sombras con 2 y recupera vida con 3. El lancero usa Barrido y Guardia del alba. Pulsa R para activar el talento racial. Puedes comparar tus monturas y elegir la activa en el establo de casa.

Las páginas 21 a 23 de la guía incluyen las nuevas habilidades, las rutas y las misiones.

## Islas del Vendaval

Habla con Vega al este de la fuente y pulsa E para volar. En las islas busca a Mael para empezar La última baliza. Sira y Joel ofrecen misiones para conseguir la manta celeste y el alazán de cobre. Para volver, habla con Vega en el muelle o en el refugio de Nácar.

Pulsa **I** para ver el nivel y la misión que desbloquea el siguiente tramo. Los límites son 4, 7, 11, 13, 15, 19, 22, 25, 28, 31, 34, 35, 37 y 40. El máximo final es 41. Cada 20 XP sobrantes de combate se convierten en 1 de oro. Al nivel máximo también se convierte el excedente de misiones. La página 16 del manual detalla los requisitos.

Visita a Ada para consultar tus oficios. Puedes localizar materiales desde el inventario. Prueba **G** en la zona verde al recoger madera, piedra o hierro. Consulta las páginas 17 a 20 para los costes, rutas y soluciones.

## El atlas y Arenalba

Pulsa **M** para ver el mundo. Acerca o aleja con la rueda, los botones o dos dedos. Arrastra para recorrer el mapa y elige una misión en la lista lateral. Al cerrar el atlas, la brújula te indica el rumbo. La selección se guarda por personaje. En línea el mundo sigue activo mientras consultas el mapa.

Para llegar a Arenalba, sal por la puerta este de Valdebruma, atraviesa el paso del sur de los campos y sigue hacia el sur desde el oasis. Cruza el arco del desierto. Desde la fuente de la ciudad, camina al norte y busca a Nura a la izquierda de la escalinata. **La séptima acequia** y **La ciudad sin agua** se pueden avanzar en paralelo.

El manual completo se incluye en PDF y en Word. Las soluciones y finales comienzan en la página 6.

## Tu primera travesía

En la plaza, busca a Vega al este de la fuente y pulsa **E → Valle de Nácar**. Busca a Iria junto al refugio. El nivel 8 es una recomendación para empezar a desafiar a los jefes. Lleva pociones, equipo y algún compañero para la última batalla.

- **WASD, flechas o clic** para moverte. **E** para interactuar. **N** para ver el capítulo, leer los requisitos de las monturas o volver al pueblo desde el refugio.
- **1** para atacar, **2** para el especial, **3** para apoyo, **4** para poción y **R** para el poder racial.
- Pulsa **Mayús** con una dirección en los últimos 0,42 segundos de un ataque marcado del jefe, a una distancia máxima de 340 unidades. Tienes 3,5 segundos para aprovechar el 70 % extra de daño del próximo ataque manual o automático de tu héroe.
- **J** abre los encargos anteriores. **I** abre el inventario. **H** monta o desmonta. El botón **Mi montura** permite entrenar a la equipada.
- En el minimapa del valle, el refugio verde recupera vida. Los puntos celestes señalan recuerdos, el blanco marca la carrera y el dorado indica el objetivo. Los dos puentes permiten cruzar el río.

## Las tres riendas del norte

El ciervo de alba se consigue en la carrera de 16 segundos. Para el lince de nieve lee las tres piedras con E. En el telar, elige con cuidado. Tu decisión fija el desenlace, la bonificación permanente del personaje y el equipo que recibes.

Para el draco del eclipse, termina el capítulo, descubre las tres piedras, registra los cinco jefes y repite la carrera en 10 segundos o menos. Vuelve al refugio y abre **N → Monturas y juramento → Jurar ante Iria**. Consigue tres esquivas perfectas contra Nácar y participa en su derrota dentro de su guarida. Puedes acumular esquivas entre intentos mientras sigas con vida. Si mueres, debes jurar de nuevo. Conservas los requisitos anteriores.
