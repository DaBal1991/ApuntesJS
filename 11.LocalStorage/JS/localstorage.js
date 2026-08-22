/*
    LocalStorage -> Persiste luego de cerrar el navegador.
    >Es una API de JS que pertenece al objeto window.
    >Solo puede almacenar strings.

    SessionStorage -> Los datos se pierden al cerrar el navegador.
*/

localStorage.setItem(`nombre`, `Test`); // Funcionan por pares de clave-valor, el primero es la clave y el segundo el valor.

// JSON.stringify -> Permite convertir en string un objeto y asi poder almacenarlo en LocalStorage.
const persona = {
    nombre: `Charles`,
    apellido: `Xavier`,

    set nuevoNombre(nombre) {
        this.nombre = nombre;
    }
};

const personaString = JSON.stringify(persona);

localStorage.setItem(`Personaje`, personaString); // .setItem -> Permite mandar a guardar en LocalStorage.

// Extraer datos de LocalStorage con .getItem
const personajeJSON = localStorage.getItem(`Personaje`); // Recupera de LocalStorage en String usando la clave.
console.log(JSON.parse(personajeJSON)); // JSON.parse -> Permite transformar el string de vuelta en objeto.  

// Eliminar de LocalStorage.
localStorage.removeItem(`nombre`); // Se pasa la clave y borra la entrada.

// Actualizar (no tiene un update por defecto) objetos de LocalStorage.
const meses = [`Enero`, `Febrero`, `Marzo`];
localStorage.setItem(`Meses`, JSON.stringify(meses)); // Se guarda el array en JSON string.
const updateMeses = JSON.parse(localStorage.getItem(`Meses`));  // Se recupera y se parsea de JSON a array.
updateMeses.push(`Abril`, `Mayo`); // Se agrega información.
console.log(updateMeses);
localStorage.setItem(`Meses`, updateMeses); // Se manda a sobreescribir la clave donde estaba el array actualizado.


// localStorage.clear() -> Limpia todo LocalStorage.
/*
    JSON.stringify y JSON.parse NO guardan los métodos de los objetos.
*/
