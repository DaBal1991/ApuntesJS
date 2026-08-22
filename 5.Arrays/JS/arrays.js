/*
    Arrays
*/

const numeros = [10, 20, 30, 40, 50];

const meses = new Array(`Enero`, `Febrero`, `Marzo`); // Creado como objeto Array.

// JS admite arrays de multiples elementos de distintos tipos a diferencia de otros lenguajes.

const deTodo = ["Hola", {nombre: "Test"}, 1000, 2.3];

// Acceder al elemento de un índice determinado.
console.table(numeros); // Muestra el array en una tabla con indice - valor (en consola).
console.log(numeros[2]); // 30

// length -> Devuelve el tamaño del array.
console.log(numeros.length); // 5 

// Recorrer array
// Clásico
for (let i = 0; i < numeros.length; i++) {
    console.log(numeros[i]);
}

const carroCompras = [ 
    {nombre: `Harina`}, 
    {nombre: `Caramelos`}, 
    {nombre: `Azúcar`}];
// forEach -> Itera sobre un array.
// producto sería cada elemento individual del array carroCompras
carroCompras.forEach(producto => console.log(producto.nombre));

// map -> Similar a forEach
// Diferencia: Map crea un array nuevo y forEach no crea nuevos arrays.
carroCompras.map(producto => console.log(producto.nombre));

numeros[0] = 100; // Sobreescribiendo datos del índice 0.

// Agregando elementos al inicio del array sin conocer la extensión.
numeros.unshift(520);

// Agregando elementos al final del array sin conocer la extensión.
numeros.push(120);

console.table(numeros);

// Spread operator en arrays (forma declarativa) - Fusionar dos arrays
numerosConMeses = [... numeros, meses];
console.table(numerosConMeses);

// Eliminar elementos de un array.
// pop -> Elimina al final del array.
// shift -> Eliminar del comienzo del arreglo.
// splice -> Eliminar desde el índice X, una cantidad Y elementos 
numeros.shift();
numeros.pop();
numeros.splice(1,1);

console.table(numeros);

// Destructuring de arrays.
const numerosDos = [10, 20, 30, 40, 50];

// Variable primero = toma el valor de posición 0, y así en orden, segun la posición de la variable será el índice del valor que toma.
const [primero, segundo, tercero] = numerosDos;
// Cada , representa que índice saltear.
const [, , , , numeroCincuenta] = numerosDos;

console.log(primero);
console.log(segundo);
console.log(tercero);
console.log(numeroCincuenta);