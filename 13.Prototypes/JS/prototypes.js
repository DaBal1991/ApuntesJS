/*
    Prototypes (proto)
    >Vinculado con los objetos, todo objeto tiene un prototype.
    >Permite trabajar con objetos de forma dinámica.
*/

function Cliente(nombre, saldo) {
    this.nombre = nombre;
    this.saldo = saldo;
}

// Creando un Prototype:
Cliente.prototype.tipoCliente = function() {  // Creando una función exclusiva para Cliente. 
    console.log(`Función desde el proto.`);   // Prototype usando function() en vez de arrow function.
    let tipo;

    if(this.saldo >= 10000) {
        tipo = `Gold`;
    } else if(this.saldo >= 5000) {
        tipo = `Silver`
    } else {
        tipo = `Bronze`;
    }

    return tipo;

}                                             // Function busca en el objeto actual y arrow function busca en la ventana global.

Cliente.prototype.nombreClienteSaldo = function() {
    return `${this.nombre} dispone de $${this.saldo}, por lo que es ${this.tipoCliente()}`;
}

// Instanciando...
const alfredo = new Cliente(`Alfredo`, 30000);

console.log(alfredo);
console.log(alfredo.tipoCliente());
console.log(alfredo.nombreClienteSaldo());

// Herencia de Protoypes
function Persona(nombre, saldo, documento) {
    Cliente.call(this, nombre, saldo) // call hereda el constructor de la clase.
    this.documento = documento;
}

// Object.create -> Copia el prototype de una clase a otra.
Persona.prototype = Object.create(Cliente.prototype);

// Heredando cliente
Persona.prototype.constructor = Cliente;

const eustaquio = new Persona(`Eustaquio`, 4500, 1342456);
console.log(`Prueba de herencia: `);
console.log(eustaquio.nombreClienteSaldo()); // Ejecutando un método de cliente heredado en Persona.


