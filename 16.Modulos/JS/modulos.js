/*
    Módulos
    IIFE -> Mantiene funciones de forma totalmente local, de modo que no puedan ser utilizados en otros módulos.
    export -> Permite exportar a otros módulos una variable o función, requiere aclarar el type module en el HTML.
*/

// Export de variable.
export const nombre = `Pérez`;

// Export de función.
export function mostrarInformacion(nombre) {
    return `Nombre: ${nombre}`;
}

// Export de clase.
export class Persona {
    constructor(nombre, apellido) {
        this.nombre = nombre;
        this.apellido = apellido;
    }

    mostrarInformacion() {
        return `${this.nombre} ${this.apellido}`;
    }
}

/*
    Export Default: 
    Se pasa al import por fuera de las { }.
    Solo puede haber un único export default por archivo.
    Pueden utilizar un alias.
*/