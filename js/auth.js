(function () {
  "use strict";

  const correoRE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const telefonoRE = /^[0-9 +()-]{9,20}$/;

  function valor(id) {
    return document.getElementById(id).value.trim();
  }

  function marcar(id, mensaje) {
    const input = document.getElementById(id);
    const error = document.getElementById("error-" + id);
    const contenedor = input.closest(".campo") || input.closest(".legal");

    contenedor.classList.toggle("campo--error", Boolean(mensaje));
    input.setAttribute("aria-invalid", mensaje ? "true" : "false");
    error.textContent = mensaje;
    return !mensaje;
  }

  function limpiarFormulario(formulario) {
    formulario.querySelectorAll(".campo--error").forEach(function (elemento) {
      elemento.classList.remove("campo--error");
    });
    formulario.querySelectorAll(".campo__error").forEach(function (elemento) {
      elemento.textContent = "";
    });
    formulario.querySelectorAll("input").forEach(function (input) {
      input.setAttribute("aria-invalid", "false");
    });
  }

  function validarRequerido(id, mensaje) {
    return marcar(id, valor(id) ? "" : mensaje);
  }

  function validarCorreo(id) {
    const correo = valor(id);

    if (!correo) {
      return marcar(id, "Escribe tu correo electrónico.");
    }
    if (!correoRE.test(correo)) {
      return marcar(id, "El correo no tiene un formato válido.");
    }
    return marcar(id, "");
  }

  function validarPassword(id) {
    const contrasena = document.getElementById(id).value;

    if (!contrasena) {
      return marcar(id, "Escribe una contraseña.");
    }
    if (contrasena.length < 8) {
      return marcar(id, "Usa al menos 8 caracteres.");
    }
    return marcar(id, "");
  }

  function validarRepetir() {
    if (!validarPassword("repetir")) {
      return false;
    }
    if (valor("repetir") !== document.getElementById("password").value) {
      return marcar("repetir", "Las contraseñas no coinciden.");
    }
    return marcar("repetir", "");
  }

  function validarFecha() {
    const fecha = valor("nacimiento");

    if (!fecha) {
      return marcar("nacimiento", "Indica tu fecha de nacimiento.");
    }
    if (fecha > new Date().toISOString().slice(0, 10)) {
      return marcar("nacimiento", "La fecha no puede ser futura.");
    }
    return marcar("nacimiento", "");
  }

  function validarTelefono() {
    const telefono = valor("telefono");

    if (!telefono) {
      return marcar("telefono", "");
    }
    if (!telefonoRE.test(telefono)) {
      return marcar("telefono", "Usa solo números, espacios o guiones.");
    }
    return marcar("telefono", "");
  }

  function validarDireccion() {
    const direccion = valor("direccion");

    if (!direccion) {
      return marcar("direccion", "Escribe tu dirección postal.");
    }
    if (direccion.length < 5) {
      return marcar("direccion", "La dirección es demasiado corta.");
    }
    return marcar("direccion", "");
  }

  function validarLegal() {
    return marcar("legal", document.getElementById("legal").checked ? "" : "Tienes que aceptar el aviso legal.");
  }

  function validarRegistro(formulario) {
    limpiarFormulario(formulario);
    let correcto = true;

    correcto = validarRequerido("nombre", "Escribe tu nombre.") && correcto;
    correcto = validarRequerido("apellidos", "Escribe tus apellidos.") && correcto;
    correcto = validarCorreo("correo") && correcto;
    correcto = validarPassword("password") && correcto;
    correcto = validarRepetir() && correcto;
    correcto = validarFecha() && correcto;
    correcto = validarTelefono() && correcto;
    correcto = validarDireccion() && correcto;
    correcto = validarLegal() && correcto;

    return correcto;
  }

  function validarLogin(formulario) {
    limpiarFormulario(formulario);
    const correo = validarCorreo("correo");
    const contrasena = validarRequerido("password", "Escribe tu contraseña.");
    return correo && contrasena;
  }

  function mostrarEstado(mensaje, tipo) {
    const caja = document.getElementById("estado");
    caja.textContent = mensaje;
    caja.className = tipo ? "estado estado--" + tipo : "estado";
  }

  function configurarPasswordVisible() {
    document.querySelectorAll("[data-ver-password]").forEach(function (boton) {
      boton.addEventListener("click", function () {
        const input = document.getElementById(boton.dataset.verPassword);
        const seVe = input.type === "password";

        input.type = seVe ? "text" : "password";
        boton.textContent = seVe ? "Ocultar" : "Mostrar";
        boton.setAttribute("aria-pressed", String(seVe));
      });
    });
  }

  function firebaseListo() {
    return typeof firebase !== "undefined" &&
      window.firebaseConfig &&
      window.firebaseConfig.apiKey.indexOf("TU_") !== 0;
  }

  function iniciarFirebase() {
    if (!firebase.apps.length) {
      firebase.initializeApp(window.firebaseConfig);
    }
    return firebase.auth();
  }

  function mensajeFirebase(error) {
    const mensajes = {
      "auth/email-already-in-use": "Ya existe una cuenta con ese correo.",
      "auth/invalid-email": "Revisa el formato del correo.",
      "auth/weak-password": "La contraseña es demasiado débil.",
      "auth/user-not-found": "No encontramos una cuenta con ese correo.",
      "auth/wrong-password": "La contraseña no es correcta.",
      "auth/invalid-credential": "El correo o la contraseña no son correctos.",
      "auth/too-many-requests": "Demasiados intentos. Espera un momento y vuelve a probar.",
      "auth/network-request-failed": "No se ha podido conectar. Comprueba tu conexión."
    };

    return mensajes[error.code] || "No se ha podido completar la operación.";
  }

  async function registrar(datos) {
    const auth = iniciarFirebase();
    const resultado = await auth.createUserWithEmailAndPassword(datos.correo, datos.password);
    const usuario = resultado.user;

    await usuario.updateProfile({ displayName: datos.nombre + " " + datos.apellidos });

    await firebase.firestore().collection("usuarios").doc(usuario.uid).set({
      nombre: datos.nombre,
      apellidos: datos.apellidos,
      correo: datos.correo,
      nacimiento: datos.nacimiento,
      direccion: datos.direccion,
      telefono: datos.telefono,
      creadoEn: firebase.firestore.FieldValue.serverTimestamp()
    });

    mostrarEstado("Cuenta creada. Te llevamos al acceso...", "exito");
    setTimeout(function () {
      window.location.href = "login.html";
    }, 900);
  }

  async function entrar(datos) {
    const auth = iniciarFirebase();
    const resultado = await auth.signInWithEmailAndPassword(datos.correo, datos.password);

    await firebase.firestore().collection("usuarios").doc(resultado.user.uid)
      .collection("accesos").add({
        fecha: firebase.firestore.FieldValue.serverTimestamp(),
        correo: resultado.user.email
      });

    mostrarEstado("Sesión iniciada. Te llevamos a la galería...", "exito");
    setTimeout(function () {
      window.location.href = "index.html";
    }, 900);
  }

  document.addEventListener("DOMContentLoaded", function () {
    configurarPasswordVisible();

    const campoFecha = document.getElementById("nacimiento");
    if (campoFecha) {
      campoFecha.max = new Date().toISOString().slice(0, 10);
    }

    const formularioRegistro = document.getElementById("formulario-registro");
    if (formularioRegistro) {
      formularioRegistro.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        if (!validarRegistro(formularioRegistro)) {
          mostrarEstado("Revisa los campos marcados.", "error");
          return;
        }
        if (!firebaseListo()) {
          mostrarEstado("Falta configurar Firebase en js/firebase-config.js.", "error");
          return;
        }

        const boton = document.getElementById("boton-registro");
        boton.disabled = true;

        try {
          await registrar({
            nombre: valor("nombre"),
            apellidos: valor("apellidos"),
            correo: valor("correo").toLowerCase(),
            password: document.getElementById("password").value,
            nacimiento: valor("nacimiento"),
            direccion: valor("direccion"),
            telefono: valor("telefono")
          });
        } catch (error) {
          mostrarEstado(mensajeFirebase(error), "error");
          boton.disabled = false;
        }
      });
    }

    const formularioLogin = document.getElementById("formulario-login");
    if (formularioLogin) {
      formularioLogin.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        if (!validarLogin(formularioLogin)) {
          mostrarEstado("Revisa los campos marcados.", "error");
          return;
        }
        if (!firebaseListo()) {
          mostrarEstado("Falta configurar Firebase en js/firebase-config.js.", "error");
          return;
        }

        const boton = document.getElementById("boton-login");
        boton.disabled = true;

        try {
          await entrar({
            correo: valor("correo").toLowerCase(),
            password: document.getElementById("password").value
          });
        } catch (error) {
          mostrarEstado(mensajeFirebase(error), "error");
          boton.disabled = false;
        }
      });
    }
  });
})();
