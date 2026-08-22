/*
    Objetos en JS
*/

//"use strict;"
// Object Literal.
const tanque = {
    nombre: `T-90`, // , <- para agregar mas propiedades al objeto, en objetos se usa : en vez de =
    pais: `Rusia`,
    imagen: `imagen.jpg`,
    // Objeto dentro de otro objeto.
    municion: {
        calibre: 125,
        tipo: ["APDFS", "HEAT-FS"]
    }
}

console.log(tanque);
console.log(tanque.municion.tipo[0]); // Accediendo al array del objeto dentro del objeto principal.

// Acceder a propiedad de objetos por sintaxis de punto.
console.log(tanque.nombre);

// Agregar propiedades en ejecución, posterior a creación del objeto.
tanque.imagen = "imagen.jpg";
console.log(tanque);

// Eliminar propiedades del objeto en ejecución.
delete tanque.imagen;

// Tomar propiedades de un objeto y pasarlos a una variable.
const nombreTanque = tanque.nombre; // Método clásico
const {nombre, pais} = tanque; // Destructuring -> Extrae el valor y crea una variable con el mismo nombre de la propiedad del objeto.
console.log(`${nombre} y ${pais}, empleando destructuring de objetos.`);
const {municion: {calibre}} = tanque; // Destructuring de un objeto dentro de otro objeto.
console.log(`${calibre} usando destructuring sobre un objeto dentro un de objeto.`);

/*  
    Congelar un objeto para evitar la modificación de propiedades requiere "use strict" al inicio;
    Object.freeze(tanque); 
    Sellar objeto, no permite agregar propiedades, pero si modificar existentes:
    Object.seal(tanque); 
*/

// Unir objetos
const torreta = {
    rotacionVertical: 28,
    rotacionHorizontal: 28
}

const fusionObjetos = Object.assign(tanque, torreta); // Forma clásica
const fusionSpread = {...tanque, ...torreta} // Fusionando objetos por medio de spread o rest operator.
console.log(fusionObjetos);
console.log(fusionSpread);

// This
const tanqueDos = {
    nombre: `Sherman M4A2`, // , <- para agregar mas propiedades al objeto, en objetos se usa : en vez de =
    pais: `EE.UU.`,
    imagen: `imagen.jpg`,
    // Objeto dentro de otro objeto.
    mostrarinfo: function() { // Función dentro de un objeto.
        console.log(`Sin emplear THIS, el objeto busca fuera de si las variables mencionadas: ${nombre} ${pais}.`);
        console.log(`Empleando THIS hace alusión a las propiedades internas del objeto: ${this.nombre} ${this.pais}.`);
    }
}

tanqueDos.mostrarinfo();

// Object Constructor (Alternativa a Object Literal)
function TanqueNuevo(nombre, pais) {
    this.nombre = nombre;
    this.pais = pais;
    this.imagen = `imagen.jpg`;
}

const tanqueTres = new TanqueNuevo(`Leopard 2`, `Alemania`);
console.log(tanqueTres);

/*
    Métodos de Objetos
    Object.keys(tanqueTres) -> Retorna un array con los nombres de las propiedades de un objeto.
    Object.values(tanqueTres) -> Retorna un array de valores asignados a las propiedades de un objeto.
    Object.entries(tanqueTres) -> Retorna todo en pares, nombre de propiedad y su valor.
*/