# Sistema de diseño de MálagaGram

Este documento recoge los valores que ya usaba la galería de MálagaGram (`index.html` y `styles.css`) y los que se han aplicado a `registro.html` y `login.html`. Así las tres páginas parecen una sola aplicación.

## Colores

| Uso | Color |
| --- | --- |
| Fondo general | `#f7f4ee` |
| Superficie de tarjetas y formularios | `#ffffff` |
| Texto principal | `#23333e` |
| Texto secundario y ayudas | `#52636e` / `#60707b` |
| Azul principal (cabecera, títulos, botones) | `#0d3b5e` |
| Azul de navegación y hover | `#115372` |
| Azul claro de bordes y detalles | `#8fc1d6` |
| Azul muy claro de fondo de etiquetas | `#e9f2f5` / `#cfe4ef` |
| Naranja de acento (guardado, enlaces, error de tarjeta) | `#d96c4f` |
| Borde de tarjetas | `#e4dbcd` |
| Error | `#d96c4f` + fondo `#fff1ec`, texto `#9c3f2b` |
| Acierto | `#236a45` + fondo `#eaf5ee` |

El naranja se usa con moderación: solo en enlaces del pie de los formularios, acentos y mensajes de error. El azul sigue siendo el color dominante.

## Tipografía

- Familia: `"Segoe UI", Arial, sans-serif`. No se carga ninguna fuente externa.
- Cuerpo: `16px`, interlinea `1.5`.
- Título de cabecera: `2rem` en móvil y `2.2rem` en escritorio, interlinea `1.1`.
- Lema: `0.95rem`, color `#cfe4ef`.
- Título del formulario: `1.45rem`; en pantallas desde `600px`, `1.7rem`.
- Etiquetas de campo: `0.92rem`, negrita.
- Textos de ayuda y error: `0.84rem`.
- Enlaces del pie del formulario: `0.9rem`.

## Tamaños, márgenes y espaciado

- Contenedor del formulario: `max-width: 620px`; desde `800px`, `720px`.
- Margen exterior del contenido: `2rem` arriba, `1rem` a los lados.
- Tarjeta del formulario: `padding: 1.4rem`; desde `600px`, `2rem`.
- Separación entre campos: `1rem`.
- Separación entre las dos columnas de un campo: `1rem`.
- Altura de los inputs: aproximadamente `2.6rem` (`0.7rem` arriba y abajo).
- Cabecera: `1.5rem 1rem 1.25rem` en móvil y `1rem 2rem` en escritorio.

## Bordes, radios y sombras

- Tarjetas: `border-radius: 16px`, borde `1px solid #e4dbcd`.
- Sombra de tarjeta: `6px 6px 18px rgba(13, 59, 94, 0.12)`.
- Campos de formulario: `border-radius: 10px`, borde `1px solid #cfd9df`.
- Botones y chips de navegación: `border-radius: 999px`.
- Caja del aviso legal: `border-radius: 10px`, fondo `#fbfaf7`.
- Transiciones: `0.2s` en campos y `0.25s` en botones, con `cubic-bezier(0.2, 0.8, 0.2, 1)` cuando hay movimiento.

## Botones y campos

- Botón principal: fondo `#0d3b5e`, texto blanco, negrita, borde del mismo color y forma de píldora.
- En hover: fondo `#115372`, subida de `1px` y sombra `4px 4px 12px rgba(13, 59, 94, 0.18)`.
- Botón deshabilitado: `opacity: 0.6` y cursor `not-allowed`.
- Enlaces interiores: naranja `#d96c4f` y negrita.
- Campos: fondo `#fbfdfd`, placeholder `#8b9aa2`.
- Botón "Mostrar/Ocultar" dentro de la contraseña: texto azul, sin borde, radio `999px`; en hover fondo `#e9f2f5`.

## Estados

| Elemento | Normal | Foco | Activo / seleccionado | Error | Deshabilitado |
| --- | --- | --- | --- | --- | --- |
| Campo | Borde `#cfd9df` | Borde `#115372` + halo azul claro | Fondo blanco | Borde `#d96c4f`, fondo `#fff7f4`, mensaje rojo | No se usa |
| Botón | Azul `#0d3b5e` | Halo exterior y hover | Se oscurece al pulsar | No aplica | `opacity: 0.6` |
| Enlace de nav | Texto blanco | Fondo `rgba(255,255,255,0.2)` | Página actual con el mismo fondo | No aplica | No se usa |
| Checkbox legal | Sin marcar | Contorno del navegador | `accent-color: #0d3b5e` | Mensaje bajo la casilla | No se usa |

Los mensajes de error siempre van debajo del campo y se marcan con `aria-invalid="true"` para que también sean comprensibles con lector de pantalla.

## Adaptación a pantallas

- Móvil: una columna; cabecera centrada; icono de usuario en la esquina superior derecha (solo el icono por debajo de `380px`).
- Desde `600px`: nombre y apellidos, contraseñas, fecha y teléfono se colocan en dos columnas; tarjeta con más padding.
- Escritorio: la galería mantiene su rejilla y menú lateral original; las páginas de registro y acceso no usan esa rejilla, dejan el formulario centrado.
- Impresión: se ocultan cabecera, navegación, icono de acceso, lateral y botones, como en la página original.

## Iconos y elementos gráficos

- Logotipo: círculo con las letras `MG`, borde `#8fc1d6`, blanco sobre azul.
- Icono de usuario: SVG de trazo simple (`stroke-width: 1.8`, sin relleno), dentro de un chip con borde azul claro.
- Corazones y flechas de la galería se mantienen igual que en la página original.
- No se usan librerías de iconos externas.
