/*
    Estructuras de Control
    Chequear el cumplimiento de una condición para la ejecución de determinadas partes del código.
*/

// if - else -> Si no se cumple la primera, se ejecuta el código de else.
const puntos = 100;

if (puntos >= 100) {
    console.log(`Puntaje: ${puntos}`); // Ejecución en caso de que la condición se cumpla.
} else {
    console.log(`Puntaje menor que 100: ${puntos}`); // Ejecución en caso de que la condición no se cumpla.
}

// else if -> Ejecuta la primer condición que se cumpla, en su defecto, ejecuta el código de else.
const dinero = 100;
const totalAPagar = 500;
const tarjetaCredito = true;

if(dinero >= totalAPagar) {
    console.log(`Compra efectuada.`);
} else if (tarjetaCredito) {
    console.log(`No tiene fondos suficientes pero puede pagar con tarjeta de crédito...`);
} else {
    console.log(`Fondos insuficientes, y no tiene tarjeta de crédito...`);
}

// switch -> Múltiples casos
const num = 1;

switch (num) {
    case 1: 
        console.log(`Lunes`);
        break;
    case 2:
        console.log(`Martes`);
        break;
    default:
        console.log(`Día inexistente...`);
} 

// Operador lógico: && (y)
const usuarioAutenticado = true
const puedePagar = true;

if (usuarioAutenticado && puedePagar) { // && -> Solo se cumple cuando ambas son verdaderas.
    console.log(`El usuario puede operar sin problemas.`);
} else {
    console.log(`Error.`);
}

// Operador lógico: || (o)
if (usuarioAutenticado || puedePagar) { // || -> Se cumple siempre que al menos una condición sea verdadera.
    console.log(`El usuario puede pagar, o bien, esta autenticado.`);
} else {
    console.log(`Error.`);
}

// Se puede usar return dentro de un if para cortar el flujo del código (requiere estar dentro de una función).
function probandoIf () {
    if (puntos < 1000) {
        console.log(`Primer if: No se ejecuta el segundo a pesar de cumplir la condición.`);
        return;
    }

    if(puntos < 999) {
        console.log(`Segundo if.`);
        return;
    }
}

probandoIf()

/* 
    Operador ternario -> (condición) ? SalidaSiVerdadero : SalidaSiFalso
    En esta estructura, un If anidado iría dentro de la salida verdera.
*/
puntos >= 100 ? console.log(`Operador ternario devuelve verdadero.`) : console.log(`Operador ternario devuelve falso.`);