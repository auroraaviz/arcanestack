# Registro de iteraciones

## Ronda de rediseño ArcaneStack

### Tarea 1 — base global

- Iteración 1: remapeados los tokens globales a la paleta morada y crema, configuradas Cinzel Decorative, Cormorant Garamond e Inter con `next/font/google`, sustituida la marca SVG por `public/arcanestack-logo.png`, actualizada la cabecera y aplicado el aviso legal sobre fondo night.
- Fallos de testing: pendientes; lint y build terminaron sin errores.
- Correcciones: pendientes del veredicto de testing.
- Resultado iteración 1: pendiente de testing.

## Funcionalidad 1: autenticación con Supabase

### Tarea 1 — clientes SSR y protección de rutas

- Iteración 1: añadidos clientes browser/server, renovación de sesión mediante `proxy.ts` y protección de `/dashboard` comprobada también en su layout de servidor.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

### Tarea 2 — registro e inicio de sesión

- Iteración 1: añadidos formularios accesibles para registro/login y acciones de servidor con validación de credenciales y soporte para confirmación por correo.
- Fallos de testing: RECHAZADA por Directriz 9: `app/dashboard/layout.tsx` consultaba `auth.getUser()` directamente fuera de `lib/supabase/` o `lib/data/`.
- Correcciones: movida la consulta a `getCurrentUser()` en `lib/supabase/auth.ts`; el layout ahora llama al helper.
- Resultado: RECHAZADA; se corrigió en la iteración siguiente.
- Iteración 2: revisada la corrección de `getCurrentUser()` y los formularios de registro/login.
- Fallos de testing: ninguno.
- Correcciones: aplicada la corrección descrita en la iteración 1.
- Resultado: APROBADO tras `npm run lint` y `npm run build` sin errores; no hay script `test` configurado.

### Tarea 3 — área privada y cierre de sesión

- Iteración 1: añadida página protegida `/dashboard` con estado vacío inicial, cuenta autenticada y formulario de logout mediante acción de servidor.
- Fallos de testing: ninguno. El primer `npm run build` durante el desarrollo detectó datos dinámicos fuera de Suspense al prerenderizar el dashboard.
- Correcciones: se marcó `/dashboard` con `instant = false` para renderizarlo bajo demanda.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

### Incidente posterior a la Tarea 3: Date.now() inestable al renderizar el dashboard

- Error reportado: Next.js 16.4.6 muestra “Blocking RouteServer — unstable value Date.now() while prerendering” con `DashboardLayout` en el stack. La búsqueda de `Date.now()`, `new Date()` y `Date(` en el código de la aplicación no encontró coincidencias.
- Causa identificada: `DashboardLayout` llamaba `getCurrentUser()` durante la fase de prerender. Esa función llama a `supabase.auth.getUser()`; el cliente `@supabase/auth-js` lee `Date.now()` al evaluar la expiración de una sesión con `expires_at`. `instant = false` está admitido por Next 16.4.6, pero configura la previsualización instantánea y no aplaza esta lectura de hora durante el prerender.
- Corrección: `DashboardLayout` y `DashboardPage` esperan `connection()` de `next/server` antes de consultar Supabase (commits `3cedffa` y `e237dd5`). Así, la verificación autenticada se ejecuta para la petición y sigue protegida en servidor; Cache Components permanece habilitado.
- Verificación: APROBADO por testing. `npm run lint` y `npm run build` pasan; el build deja `/dashboard` como ruta dinámica con Cache Components.
- Comprobación manual: registro, inicio de sesión, acceso al dashboard, cierre de sesión y nuevo inicio de sesión verificados en local.

## Portada ArcaneStack

### Tarea 1 — página de inicio estática

- Iteración 1: sustituida la plantilla de Create Next App por una portada responsive y accesible con el nombre ArcaneStack, una descripción del gestor de mazos de Magic: The Gathering y enlaces de acceso a login, registro y mazos. La página no consulta la sesión ni usa APIs.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; la raíz se genera como ruta estática. No hay script `test` configurado.

## Funcionalidad 2: CRUD de mazos

### Tarea 1 — capa de datos

- Iteración 1: añadidos `listDecks()`, `getDeck(deckId)`, `createDeck(input)`, `updateDeck(deckId, input)` y `deleteDeck(deckId)` en `lib/data/decks.ts`. Cada operación obtiene el usuario con `getCurrentUser()` en el servidor y filtra por su ID o lo asigna al crear; ninguna acepta `user_id` como entrada. Errores de Supabase se propagan con mensajes de contexto.
- Iteración 1: APROBADO por lint/build, pero RECHAZADO por testing.
- Fallos de testing: [Directriz nº 6] `lib/data/decks.ts:78-83`: `updateDeck()` pasa `input` directamente a `.update()`. Un objeto de entrada con una propiedad adicional `user_id` podría modificar el dueño del mazo. Construye el objeto de actualización explícitamente con `name`, `format` y `description`, y nunca actualices `user_id`.
- Correcciones: la iteración 2 construye el objeto de actualización explícitamente con `name`, `format` y `description`, excluyendo cualquier propiedad adicional.
- Resultado iteración 1: RECHAZADO.
- Iteración 2: aplicada la corrección para limitar los campos actualizados.
- Fallos de testing: ninguno.
- Correcciones: se construye explícitamente el objeto de actualización con `name`, `format` y `description`, por lo que no se aceptan campos adicionales como `user_id`.
- Resultado iteración 2: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores.

### Tarea 2 — listado de mazos

- Iteración 1: sustituido el estado vacío de `/dashboard` por listado con nombre, formato y descripción; se añadieron estados vacío, error con reintento y carga accesible. La consulta espera `connection()` y usa `listDecks()` desde `lib/data/decks.ts`.
- Fallos de testing: ninguno.
- Correcciones: el build detectó una variable `decks` posiblemente no inicializada; se tipó como `Deck[]` y se inicializó vacía antes de la consulta.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; el dashboard se mantiene dinámico y el estado de carga queda disponible.

### Tarea 3 — crear mazo

- Iteración 1: añadida ruta de creación y formulario accesible; la acción valida en servidor nombre (1–80), formato y descripción (máximo 500) antes de llamar a `createDeck()`. `user_id` se obtiene en la capa de datos desde la sesión.
- Fallos de testing: ninguno.
- Correcciones: el primer build detectó el estado inicial sin tipo del formulario y después una lectura dinámica durante el prerender de la ruta. Se tipó el estado y la página espera `connection()`.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; `/dashboard/decks/new` se genera como ruta dinámica. No hay script `test` configurado.

### Tarea 4 — editar, borrar y detalle del mazo

- Iteración 1: añadidas las páginas de detalle y edición, acciones de edición y borrado con validación/propiedad en servidor, confirmación antes del borrado y enlaces desde el listado. Las páginas de detalle y edición esperan `connection()` antes de consultar el mazo y muestran not-found para mazos inexistentes o ajenos.
- Fallos de testing: [Directriz nº 20] `app/dashboard/decks/[id]/loading.tsx`: no existe un estado de carga para las páginas de detalle y edición, que consultan Supabase. Añade un `loading.tsx` accesible en el segmento `[id]`.
- Correcciones: añadida `app/dashboard/decks/[id]/loading.tsx` con indicador accesible `role="status"`, `aria-busy` y texto para lectores de pantalla.
- Resultado iteración 1: RECHAZADO.
- Iteración 2: aplicada la corrección para cargar los datos de detalle y edición con un estado accesible.
- Fallos de testing: ninguno.
- Correcciones: añadida `app/dashboard/decks/[id]/loading.tsx` con indicador accesible `role="status"`, `aria-busy` y texto para lectores de pantalla.
- Resultado iteración 2: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; las rutas quedan dinámicas.

## Funcionalidad 3: buscador de cartas y cartas del mazo

### Tarea 1 — cliente Scryfall y Route Handler

- Iteración 1: añadidos búsqueda y consulta por id en `lib/scryfall.ts`, con normalización de cartas, cabeceras requeridas y cola que respeta una pausa mínima de 100 ms; añadido `GET /api/cards/search` con sesión y validación de `q`.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

### Tarea 2 — datos y acciones de cartas del mazo

- Iteración 1: añadidas funciones para listar, añadir, actualizar cantidad y quitar cartas. Cada operación verifica sesión y propiedad del mazo; al añadir, el servidor reconsulta Scryfall por id y guarda campos explícitos. La validación de cantidad está separada para incorporar las reglas de Magic en la funcionalidad 4.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

### Tarea 3 — buscador de cartas

- Iteración 1: añadido buscador con debounce de 400 ms, estados accesibles, resultados con imágenes de Scryfall y formulario para añadir una cantidad al mazo; configurado el dominio remoto de imágenes.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

### Tarea 4 — lista de cartas del mazo

- Iteración 1: añadida en el detalle una lista de cartas con imágenes, nombre y cantidad; se agregaron controles para cambiar cantidad y quitar, junto con estados vacío, error con reintento y carga mediante el estado de la ruta.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

## Aviso legal global

### Tarea 1 — pie de página global

- Iteración 1: añadido un `<footer>` estático al layout raíz con el aviso legal exacto de Wizards of the Coast y Scryfall; no consulta sesión ni APIs.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

## Reglas de Magic

### Tarea 1 — validacion de copias y tamano maximo Commander

- Iteracion 1: ampliada la validacion de `lib/data/deck-cards.ts` para rechazar mas de cuatro copias en Standard, mas de una en Commander salvo tierras basicas y mas de 100 cartas en Commander, tanto al anadir como al cambiar cantidad. El formato y las cantidades existentes se leen desde la base de datos en el servidor; el tamano minimo/exacto del mazo no bloquea escrituras.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteracion inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

### Tarea 2 — estado de validez del mazo

- Iteración 1: añadida la función pura `validateDeckSize()` para calcular el total y la validez de Standard y Commander; el detalle muestra el total y un mensaje accesible, o indica que no puede calcularse si falla la carga de cartas.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

## Ronda visual — The Living Grimoire

### Tarea 1 — sistema de diseño global y portada

- Iteración 1: añadidos tokens claros de papel/verde, fuentes editorial/UI/monospace, navegación superior estática y responsive, pie legal y portada editorial con ornamentos SVG/CSS discretos.
- Fallos de testing (RECHAZADO):
  - [Solicitud del usuario] app/globals.css:11: --ink-muted: #6D6C65 queda ligeramente por debajo de 4,5:1 sobre #F0EEE8. Oscurece el token para asegurar el contraste mínimo.
  - [Solicitud del usuario] REGISTRO.md:141-157: la sección «Ronda visual — The Living Grimoire» / Tarea 1 está duplicada. Conserva una sola entrada.
- Correcciones: oscurecido `--ink-muted` a `#66655F`; eliminada la entrada duplicada y consolidado el historial de la tarea.
- Resultado iteración 1: RECHAZADO.
- Iteración 2: aplicada la corrección de contraste y consolidación de la sección.
- Fallos de testing (iteración 2): ninguno.
- Correcciones: no aplican en esta iteración.
- Resultado iteración 2: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; la portada raíz permanece estática.

### Tarea 2 — dashboard y formularios

- Iteración 1: rediseñado el listado de mazos con composición editorial, tipografía serif, insignias de formato y ornamento discreto; formularios de creación/edición y acceso adoptan las superficies, colores y tipografía del sistema visual. Se eliminó el encabezado local duplicado, usando la navegación global ya existente.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.

### Tarea 3 — detalle de mazo

- Iteracion 1: aplicado el sistema visual claro al detalle del mazo, buscador, resultados, lista de cartas y controles; se conserva la forma y ajuste de imagenes. El estado de validez incorpora icono junto al mensaje textual y total.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteracion inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores; no hay script `test` configurado.
### Tarea 4 — estados de carga y error claros

- Iteración 1: actualizados los esqueletos de dashboard y detalle al sistema claro con tokens existentes, estados de error y acción Reintentar; retiradas las alturas de pantalla completa de los segmentos para que el footer permanezca al pie.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteración inicial.
- Resultado: APROBADO. `npm run lint` y `npm run build` finalizaron sin errores.


## Correccion visual del boton destructivo

### Tarea 1 — boton Borrar mazo

- Iteracion 1: actualizado el token de color destructivo y el boton compartido del dashboard y detalle.
- Fallos de testing: ninguno.
- Correcciones: no aplican en la iteracion inicial.
- Resultado: APROBADO. Contrastes calculados: texto/superficie del boton 9,56:1; fondo/pagina 8,90:1; fondo/superficie 9,56:1; texto en hover 12,46:1; foco 7,93:1. `npm run lint` y `npm run build` finalizaron sin errores.

## Ronda de rediseño ArcaneStack — correcciones Tarea 1

- Iteración 2: sustituido el borde semitransparente por violet opaco (3,97:1 sobre parchment) y movidos «Entrar» / «Mis mazos» / «Cerrar sesión» a navegación client que observa la sesión, preservando el renderizado estático de `/`.
- Fallos de testing (RECHAZADO):
  - [Tarea 1] `app/layout.tsx:36,54,58`: los bordes no alcanzan 3:1 sobre parchment: `violet/50` da **1,85:1** y lilac da **2,22:1**. Usa un color de borde aprobado con contraste suficiente y sin reducir su opacidad.
  - [Tarea 1] `app/layout.tsx:47-60`: «Mis mazos», «Cerrar sesión» y «Entrar» se muestran siempre. El pedido condiciona los dos primeros a que haya sesión; ajusta la cabecera sin volver dinámica `/`.
- Correcciones: bordes opacos violet; `components/site-navigation.tsx` muestra «Mis mazos» y «Cerrar sesión» con sesión activa, y «Entrar» sin sesión. El layout raíz sigue siendo server/static.
- Resultado iteración 2: pendiente de re-testing.
- Verificación de develop tras corregir el JSX: `npm run lint` y `npm run build` pasan; build vuelve a mostrar `○ /`.

## Ronda de rediseño ArcaneStack — Tarea 1, iteración 3

- Fallos de testing (RECHAZADO):
  - [Restricción de colores] `public/next.svg:1`, `public/file.svg:1`, `public/globe.svg:1`, `public/vercel.svg:1`, `public/window.svg:1`: quedan valores hex sueltos fuera de `app/globals.css`. El grep del proyecto los detecta; elimina esas plantillas no usadas o adapta sus colores para cumplir la restricción.
  - Contrastes verificados: night/parchment 13,26:1; plum/parchment 6,65:1; violet/parchment 3,97:1; lilac/night 5,98:1; peach/night 10,11:1; ink-muted/parchment 6,99:1; danger/parchment 9,45:1; danger-hover/parchment 12,32:1. Los contrastes de texto cumplen 4,5:1 y el borde violeta opaco supera 3:1.
  - `npm run lint` y `npm run build` pasan; `/` permanece estática (`○`). Logo 608×626, dimensiones render conservan la proporción. Navegación muestra «Entrar» sin sesión y «Mis mazos»/«Cerrar sesión» con sesión.
  - Sin fuentes antiguas ni usos de colores predeterminados en `app`, `components` o `lib`; `.env*` está ignorado y solo `.env.example` está versionado.
- Correcciones: eliminados los cinco SVG de plantilla que no tenían referencias en la aplicación.
- Resultado iteración 3: pendiente de re-testing.

## Ronda de rediseño ArcaneStack — Tarea 1, iteración 4

- Fallos de testing (RECHAZADO):
  - [Solicitud del usuario] `app/page.tsx:54` y `components/decks/deck-card-controls.tsx:26`: `border-line/80` contrasta 2,88:1 con parchment, por debajo de 3:1.
  - [Solicitud del usuario] `app/dashboard/page.tsx:68` y `app/dashboard/decks/[id]/page.tsx:63`: `border-forest/35` contrasta 1,74:1 con parchment.
  - [Solicitud del usuario] `app/dashboard/decks/[id]/page.tsx:40,64`: `border-gilt/70` contrasta 2,46:1.
  - [Solicitud del usuario] `components/decks/deck-card-controls.tsx:46`: `border-forest/40` contrasta 1,90:1.
  - [Solicitud del usuario] `app/dashboard/decks/[id]/page.tsx:74`: `border-red-900/25` contrasta aproximadamente 1,58:1.
- Verificaciones adicionales: lint/build pasan; `/` permanece estática; logo 608×626 con proporción intacta; no se encontraron fuentes antiguas ni colores hex sueltos fuera de globals; `.env*` ignorado salvo `.env.example`.
- Correcciones: sustituida cada opacidad de borde por el token sólido existente (`border-line`, `border-forest`, `border-gilt`, `border-danger`).
- Resultado iteración 4: RECHAZADO.
- Iteración 5: aplicados todos los bordes sólidos con contraste suficiente.
- Fallos de testing (RECHAZADO): [Solicitud del usuario] `app/dashboard/decks/[id]/loading.tsx:16` conserva `border-gilt/70` (contraste ≈2,46:1 sobre parchment). No aprobaré hasta que ese borde también se vuelva opaco.
- Correcciones: sustituido `border-gilt/70` por el token opaco `border-gilt` en el esqueleto de carga del detalle.
- Resultado iteración 5: RECHAZADO.
- Iteración 6: corregido el último borde semitransparente detectado.
- Fallos de testing: ninguno.
- Correcciones: opacidad eliminada en el borde del esqueleto de carga del detalle mediante el token sólido `border-gilt`.
- Contrastes verificados por testing: night/parchment 13,26:1; plum/parchment 6,65:1; violet/parchment 3,97:1; lilac/night 5,98:1; peach/night 10,11:1; ink-muted/parchment 6,99:1; danger/parchment 9,45:1; danger-hover/parchment 12,32:1.
- Verificaciones: `npm run lint` y `npm run build` pasan; `/` es estática; logo 608×626 con proporción preservada; grep de fuentes antiguas, hex fuera de globals y bordes opacos pasa; `.env*` ignorado y solo `.env.example` versionado.
- Resultado iteración 6: APROBADO.
## Ronda de rediseño ArcaneStack — Tarea 2, iteración 1

- Implementación: renovada app/page.tsx con escena SVG de paisaje, marca en Cinzel Decorative, titular “Tu mazo, listo para jugar”, texto de presentación, CTA de creación, abanico de tres cartas CSS sobre borde rasgado y sección “Tu mesa de juego” con tres pilas etiquetadas “Mazos de ejemplo”. Se mantiene estática y se omite la frase prohibida.
- Fallos de testing: ninguno.
- Correcciones: no aplican.
- Verificaciones: npm run lint y npm run build pasan; / permanece estática. No hay script test configurado.
- Veredicto literal de testing: APROBADO.

## Ronda de rediseño ArcaneStack — Tarea 3, iteración 1

- Implementación: extraído el hero a `components/home/hero.tsx`, con CTA configurable y reutilización en `/dashboard`. Añadidos `DeckPile` y `TableSection`; la portada pasa un array vacío y presenta estado vacío sin datos de muestra. La cabecera global usa fondo night y controles crema/lilac. El abanico usa `z-40` sobre el borde rasgado `z-30`, con margen inferior de 32 px y separación entre cartas laterales y central.
- Fallos de testing: ninguno.
- Correcciones: no aplican.
- Verificaciones: `npm run lint` y `npm run build` pasan. Testing confirmó sesión/conexión, datos reales en `TableSection`, CTA de estado vacío, accesos a detalle/edición/borrado y ausencia de validez/totales.
- Veredicto literal de testing: APROBADO.

## Ronda de rediseño ArcaneStack — formularios de autenticación

### Iteración 1 (restyle solicitado en rama rediseno)

- Tarea: actualizar el aspecto visual de `/login` y `/register` y del formulario compartido, conservando las acciones y atributos funcionales.
- Cambios: tarjeta oscura centrada, marca, fondo degradado y círculo SVG decorativo; estilos de campos, ayuda accesible de contraseña, toggle de visibilidad, CTA, avisos y enlaces cruzados. Añadidos `--night-raised`, `--night-sunken` y `--danger-soft` en `app/globals.css`.
- Fallos de testing: ninguno.
- Correcciones: no aplican.
- Contrastes calculados: parchment/raised 11.06:1; lilac/raised 4.99:1; lilac/sunken 6.84:1; danger-soft/sunken 9.84:1; parchment/sunken 15.16:1; night/peach 10.11:1; peach/raised 8.43:1; violet/sunken (borde de campo) 3.82:1.
- Verificaciones: `npm run lint` y `npm run build` pasan; grep sin hex sueltos ni `font-mono`; no hay script `test` configurado.
- Veredicto literal de testing: APROBADO.
- Resultado iteración 1: APROBADO.

### Iteración 1

- Implementación: renovado `components/auth/auth-form.tsx` para `/login` y `/register` con fondo night degradado, círculo arcano SVG decorativo, tarjeta centrada con marca, títulos Cormorant, campos con iconos SVG, labels y placeholders de alto contraste, botón peach y enlaces cruzados solicitados. Añadido control accesible para mostrar/ocultar contraseña y avisos de error con icono y texto. Se mantienen `signIn` y `signUp` y los dos campos existentes.
- Fallos de testing (RECHAZADO): el subtítulo aparecía antes del título; el encabezado del registro duplicaba el de la tarea anterior.
- Correcciones: se aplicarán en la iteración 2.
- Resultado iteración 1: RECHAZADO.

### Iteración 2

- Correcciones: colocado el título antes del subtítulo y cambiado el encabezado a «formularios de autenticación» para identificar esta tarea sin duplicar la anterior.
- Fallos de testing: ninguno.
- Validación: `npm run lint`, `npm run build` y `git diff --check` finalizaron sin errores. No hay script `test` configurado.
- Veredicto literal de testing: APROBADO.
- Resultado iteración 2: APROBADO.

## Ronda de rediseño ArcaneStack — Tarea 4, iteración 1

- Implementación: dashboard reutiliza `TableSection` con mazos reales mapeados a `{ id, name, format }`. Cada pila conserva acceso a detalle, edición y el formulario de borrado existente. El estado vacío muestra “Aquí aparecerán tus mazos” y el CTA “Crear mi primer mazo” hacia la creación. Se mantienen `connection()`, comprobación de sesión y estado de error.
- Fallos de testing: ninguno.
- Correcciones: no aplican.
- Verificaciones: lint/build pasan; el revisor confirmó sesión y conexión, mazos reales en `TableSection`, CTA de estado vacío, accesos a detalle/edición/borrado y ausencia de validez/totales.
- Veredicto literal de testing: APROBADO.
