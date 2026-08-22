const nombre = prompt(`Ingrese nombre: `);

// querySelector -> Sirve para buscar elementos CSS.
document.querySelector(`.contenido`).innerHTML = `Hola ${nombre}`;