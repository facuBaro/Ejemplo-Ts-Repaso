interface DatosUsuario{
    nombre: string;
    email: string;
    edad: number;
    activo: boolean;
}
interface Usuario{
    id: number;
    nombre: string;
    email: string;
    edad: number;
    activo: boolean;
    fechaCreacion: Date;
}
function crearUsuario(datos: DatosUsuario): Usuario{
    return{
        id: Date.now(),
        nombre: datos.nombre,
        email: datos.email,
        edad: datos.edad,
        activo: datos.activo,
        fechaCreacion: new Date()
    };
}

const datosDeEntrada={
    nombre: "Ana Garcia",
    email: "ana@gmail.com",
    edad: 25,
    activo: true
};

const nuevoUsuario = crearUsuario(datosDeEntrada);
console.log("Usuario creado: ");
console.log(nuevoUsuario);
console.log(`ID: ${nuevoUsuario.id}`);
console.log(`Nombre: ${nuevoUsuario.nombre}`);
console.log(`Email: ${nuevoUsuario.email}`);
console.log(`Fecha de creacion: ${nuevoUsuario.fechaCreacion}`);