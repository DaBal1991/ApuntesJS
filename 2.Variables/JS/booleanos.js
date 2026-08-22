/*
    Booleano solo puede tener uno de dos valores: verdadero o falso.
*/

const booleanUno = true;
const booleanDos = false;

// Buenas prácticas con booleanos -> No usar comparador en el if, ya se presume el valor por defecto que arrastra el valor booleano.

if(booleanUno) { // if true...
    console.log(`Encendido.`);
} else {
    console.log(`Apagado.`);
}

// Operador ternario
console.log(booleanUno ? `Encendido.` : `Apagado.`);