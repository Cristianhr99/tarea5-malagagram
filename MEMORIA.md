# Memoria breve

- Repositorio: https://github.com/Cristianhr99/tarea5-malagagram
- Web publicada: https://cristianhr99.github.io/tarea5-malagagram/

## Qué se ha hecho

Se ha partido del proyecto MálagaGram de la tarea anterior (galería de la provincia de Málaga) y se le han añadido dos páginas nuevas: `registro.html` y `login.html`. La galería original se ha dejado casi igual; solo se ha añadido un icono de usuario en la esquina superior derecha para entrar o registrarse.

Antes de tocar los formularios se ha escrito `design.md` con los colores, tipografía, radios, sombras y estados que ya usaba `styles.css`. Después se ha creado `auth.css`, que reutiliza esos mismos valores, y `js/auth.js` para las validaciones y la conexión con Firebase.

El registro crea la cuenta con Firebase Authentication y guarda nombre, apellidos, correo, fecha, dirección y teléfono en Firestore. El acceso guarda un documento con la fecha y hora de entrada dentro de `usuarios/{uid}/accesos`. Las contraseñas no se guardan en Firestore.

## Herramientas y modelos

| Herramienta | Proveedor | Modelo | Tipo |
| --- | --- | --- | --- |
| OpenCode (agente de programación usado en el entorno de desarrollo, tipo Cline/Continue) | opencode | big-pickle | Servicio usado en esta práctica, sin coste para esta entrega |

No se ha contratado ningún plan de pago. La configuración de Firebase también es gratuita dentro de los límites normales de Spark.

## Dificultades encontradas

- El proyecto anterior no tenía JavaScript, así que hubo que decidir dónde colgar los scripts sin romper la maquetación. Se ha dejado `styles.css` intacto salvo el icono de usuario y se ha creado `auth.css` aparte.
- El SDK modular de Firebase obliga a trabajar con módulos y servidor local. Para mantenerlo sencillo se ha usado la versión compat del SDK, que funciona con etiquetas `<script>` y Live Server.
- Firebase exige añadir el dominio de `localhost` o el de GitHub Pages en *Authentication → Settings → Authorized domains*. Si no, el login falla aunque las claves estén bien.
- Las reglas de Firestore hay que publicarlas a mano desde la consola o con Firebase CLI; el archivo `firestore.rules` está preparado pero no se aplica solo.

## Prompts utilizados (selección)

1. «Lee el enunciado y dime qué archivos necesito. Quiero algo simple y que pueda explicar en clase, sin cosas raras.»
2. «Mira el repo de MálagaGram y saca de ahí la paleta y la tipografía para escribir design.md.»
3. «Crea registro.html y login.html con los campos pedidos, validación en JavaScript y botón para ver la contraseña. Usa las clases del CSS que ya existe.»
4. «Conecta Firebase Auth y Firestore: registro, acceso e historial de accesos. No guardes contraseñas y deja las reglas de seguridad.»
5. «Revisa el código por si hay fallos tontos y dime qué puedo defender en la entrega.»

## Cambios principales revisados

- Se ha añadido el enlace con icono de usuario en `index.html` y un bloque pequeño en `styles.css`.
- Se han creado `auth.css`, `js/auth.js` y `js/firebase-config.js`.
- Se ha corregido el botón de "Mostrar" para que quede dentro de la contraseña y no se desplace al añadir mensajes de error.
- Se han separado los mensajes de validación del navegador de los de Firebase, para que el usuario vea siempre texto en español.
- Se ha añadido `firestore.rules` y `firebase.json` para dejar preparado el despliegue.

## Capturas

Las capturas están en `capturas/`:

- `registro.png`: formulario de registro.
- `login.png`: formulario de acceso.
- `validacion.png`: mensajes de validación al enviar con datos incorrectos.

## Pruebas hechas

Se ha comprobado en el navegador que los dos botones de "Mostrar/Ocultar" funcionan, que el correo con formato incorrecto muestra aviso, que las contraseñas distintas se detectan y que el formulario no se envía si falta algún dato. Las pruebas reales de registro y acceso se hacen una vez sustituidos los valores de `js/firebase-config.js` por los del proyecto Firebase propio.
