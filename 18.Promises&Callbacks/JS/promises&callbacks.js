/*
    Callbacks
*/

const paises = [`Francia`, `Argentina`, `España`, `Perú`, `Paraguay`];

function nuevoPais(pais, callback) {
    setTimeout(() => {
        console.log(`--- Listado con callback ---`);
        paises.push(pais);
        callback();
    }, 2000);
}

function mostrarPaises() {
    setTimeout(() => {
        paises.forEach(pais => {
            console.log(pais);
        });
    }, 1000);
}

mostrarPaises();
nuevoPais(`Irlanda`, mostrarPaises); // Agrega y vuelve a llamar a la función para mostrar la lista completa con el agregado.

/*
    Callback Hell
*/
// const vehiculos = [];

// function nuevoVehiculo(vehiculo, callback) {
//     vehiculos.push(vehiculo);
//     console.log(`Agregado: ${vehiculo}`);
//     callback();
// }

// function mostrarVehiculos() {
//     console.log(vehiculos);
// }

// function iniciarCallbackHell() {
//     setTimeout(() => {
//         nuevoVehiculo(`Tanque`, mostrarVehiculos);

//         setTimeout(() => {
//             nuevoVehiculo(`Automóvil`, mostrarVehiculos);

//             setTimeout(() => {
//                 nuevoVehiculo(`Avión`, mostrarVehiculos);
//             });
//         }, 3000);
//     }, 3000);
// }

// iniciarCallbackHell();

/*
    Promise
*/

// Resolver = Cuando se ejecuta correctamente.
// Reject = Cuando ocurre un error.
const aplicarDescuento = new Promise((resolve, reject) => {

    const descuento = true;

    if(descuento) {
        resolve(`Descuento aplicado.`);
    } else {
        reject(`No aplica descuento.`);
    }

});

// Tres estados de los Promises:
// Fullfiled = Promise cumplido.
// Rejected = Promise no cumplido.
// Pending = Promise en espera.

// .then() -> Acción que ocurre una vez realizado el promise.
aplicarDescuento
    .then(resultado => console.log(resultado)) // Puede recibir una función para ejecutarse. 
    .catch(error => console.log(error)) // Permite imprimir en consola el error que se produjo, de otro modo, no muestra el rejected.

/*
    Callback Hell a Promises
*/
const vehiculos = [];

const nuevoVehiculo = vehiculo => new Promise(resolve => {
    setTimeout(() => {
        vehiculos.push(vehiculo);
        resolve(`Vehículo agregado: ${vehiculo}`); // lo que esta en resolve() es lo que se va a pasar al .then() como resultado.
    }, 3000);
});

nuevoVehiculo(`Barco`)
    .then((resultado) => {
        console.log(resultado);
        return nuevoVehiculo(`Ekranoplano`);
    })
    .then((resultado) => {
        console.log(resultado);
        return nuevoVehiculo(`Automóvil`);
    })
    .then((resultado) => {
        console.log(resultado);
    })
