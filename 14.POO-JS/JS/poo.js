/*
    Programación Orientada a Objetos (POO) en JS.
    >POO se incorporo en 2015 a JS como una mejora al object constructor.
*/

// Definiendo una clase:
// 1. Class declaration:
class Persona {
    // Cuerpo de la clase

    #nombre; // # -> Hace que la propiedad sea private, por default, será public. Al ser private solo se podrá acceder por vía de un método de clase.

    // Constructor de la clase:
    constructor(nombre, apellido) {
        this.#nombre = nombre;
        this.apellido = apellido;
    }

    // Métodos (Funciones de clase)
    mostrarInfo() {
        return `Nombre y apellido: ${this.#nombre} ${this.apellido}`;
    }

    // Método/propiedad static:
    // No requieren una instancia para ejecutarse.
    static ejemplo() {
        return `Esto viene de un método static.`;
    }

    setNombre(nombre) {
        this.#nombre = nombre;
    }

    getNombre() {
        return this.#nombre;
    }
}

// 2. Class expression: 
const Cliente = class {
    // Cuerpo de la clase
}

// Herencia
// X extends Y -> X es una clase hijo de Y, recibiendo las propiedades y métodos del padre.
class Trabajador extends Persona {
    constructor(nombre, apellido, sueldo) {
        super(nombre, apellido); // Va a la clase padre y busca las propiedades que se heredan.
        this.sueldo = sueldo;
    }

    // Si se reescribe un método con el mismo nombre, se reescribe el método heredado.

    static ejemplo() {
        return `Esto viene de un static reescrito en la herencia.`
    }
}

// Instanciando una clase:
const jorge = new Persona(`Jorge`, `Peréz`);
console.log(jorge);
console.log(jorge.mostrarInfo());
console.log(Persona.ejemplo()); // El método static es llamado directo desde la clase sin instanciarlo en un objeto determinado.

const ernesto = new Trabajador(`Ernesto`, `Gómez`, 1000000);
console.log(ernesto.mostrarInfo()); // Ejecutando un método heredado de Persona en Trabajador instanciado a través del objeto ernesto.
console.log(Trabajador.ejemplo());

// Probando métodos de clase para modificar y mostrar un atributo privado.
jorge.setNombre(`Carlos`);
console.log(jorge.getNombre());