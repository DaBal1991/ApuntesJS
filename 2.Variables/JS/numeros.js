/*
    Variables númericas
*/

// parseInt -> Convierte strings a Integer.
// parseFloat -> Convierte strings a Float.

const numeroUno = 20;
const numeroDos = 40;
const numeroTres = -10;

let resultado;

// Suma
resultado = numeroUno + numeroDos; // 60
console.log(`La suma entre ${numeroUno} y ${numeroDos} es ${resultado}`);

// Resta
resultado = numeroDos - numeroUno; // 20
console.log(`La resta entre ${numeroDos} y ${numeroUno} es ${resultado}`);

// Multiplicación
resultado = numeroDos*numeroTres; // -400
console.log(`La multiplicación entre ${numeroDos} y ${numeroTres} es ${resultado}`);

// División
resultado = numeroDos / numeroTres; // -4
console.log(`La división entre ${numeroDos} y ${numeroTres} es ${resultado}`);

// Módulo
resultado = numeroDos % numeroUno; // 0
console.log(`El módulo entre ${numeroDos} y ${numeroTres} es ${resultado}`);

// Objeto Math de JS incluye varias funciones matemáticas...
console.log(Math.PI);
console.log(Math.pow(numeroUno, 2));

/*
    Orden de prelación:
    1. ( )
    2. / y *
    3. - y +

*/

// Incremento
let valor = 5;
valor++; // 5 -> 6 siguiente aparición.
++valor; // 7 porque fue aumentado previamente y ++ a la izquierda aumenta inmediatamente el valor en 1.
valor += 3; // 10 -> aumenta de 3 en 3.

// Decremento
let valorDos = 5;
valorDos-- // 5 -> 4 siguiente aparición.
--valor; // 3 porque fue decrementado previamente y -- a la izquierda decrementa inmediatamente el valor en 1.
valor -= 3; // 0 -> decremento de 3 en 3.