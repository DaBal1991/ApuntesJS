import { nombre, mostrarInformacion, Persona } from "./modulos.js"; // Importacion con export.

console.log(nombre);
mostrarInformacion(nombre);

const cliente = new Persona(`Emilio`, `Pérez`);
console.log(cliente.mostrarInformacion());

class Socio extends Persona {
    constructor(nombre, apellido, categoria) {
        super(nombre, apellido);
        this.categoria = categoria;
    }

    mostrarInformacion() {
        return `Socio: ${this.nombre} ${this.apellido} ${this.categoria}`;
    }
}

const socioNuevo = new Socio(`Juan`, `Peralta`, `Premium`);
console.log(socioNuevo.mostrarInformacion());