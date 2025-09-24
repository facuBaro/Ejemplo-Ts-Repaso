"use strict";
function crearUsuario(datos) {
    return {
        id: Date.now(),
        nombre: datos.nombre,
        email: datos.email,
        edad: datos.edad,
        activo: datos.activo,
        fechaCreacion: new Date()
    };
}
const datosDeEntrada = {
    nombre: "Ana Garcia",
    email: "ana@gmail.com",
    edad: 25,
    activo: true
};
const nuevoUsuario = crearUsuario(datosDeEntrada);
