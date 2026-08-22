/*
    Iteradores
    Se ejecuta código hasta que una condición se cumpla o deje de cumplirse.
*/

// For -> Ejecuta el código la cantidad de veces que determine la condición.
console.log(`Ciclo For`);
for(let i = 0; i < 10; i++) {
    console.log(i);
}

for(let i = 0; i <= 20; i++) {
    if(i%2 === 0) {
        console.log(`Número ${i} es par.`);
    } else {
        console.log(`Número ${i} es impar.`);
    }
}

/*
    break: Rompe abruptamente el ciclo, mas allá de que se haya cumplido o no la condición.
    continue: Continua el ciclo a pesar de haberse cumplido la condición.
*/

// Fizz Buzz -> Empezar por la condición menos común, de modo que pueda seguir entrando para comprobar las demás.
// Multiplos de 3 -> Fizz
// Multiplos de 5 -> Buzz
// Multiplos 3 y 5 -> Fizzbuzz!
for(let i = 1; i <= 100; i++) {
    if(i%3 === 0 && i%5 === 0) {
        console.log(`${i}: Fizzbuzz!`);
    } else if (i%5 === 0) {
        console.log(`${i}: Buzz!`);
    } else if (i%3 === 0) {
        console.log(`${i}: Fizz!`);
    }
}


// While -> Verifica la condición previo a ejecutar el ciclo.
console.log(`Ciclo While`);
let i = 0;

while(i < 10) {
    console.log(i);
    i++;
}

// Do-While -> Se ejecuta al menos un vez, y luego verifica la condición.
console.log(`Ciclo Do-While`);
i = 0;
do {
    console.log(i);
    i++;
} while(i < 10);


// forEach
const tareasDomesticas = [`Lavar`, `Cocinar`, `Planchar`];

console.log(`Usando forEach`);
tareasDomesticas.forEach((tarea) => {
    console.log(tarea);
})

// map
console.log(`Usando map`);
tareasDomesticas.map((tarea) => {
    console.log(tarea);
})

// for ... of
console.log(`Usando For ... of`);
for(let tarea of tareasDomesticas) { // <- Se crea la variable que se referira a cada elemento particular del vector.
    console.log(tarea);
}

// for ... in -> Similar a for ... of pero itera sobre objetos exclusivamente.

/*
    Iteradores nuevos: Varientes de for...
*/
const ciudades = [`Buenos Aires`, `La Paz`, `Madrid`, `Washington D.C.`, `Distrito Federal`, `París`, `Camberra`, `Lima`];

// Entries Iterator
// Imprime llave y valor en simúltaneo, si no hay llave, la crea.
for(let entry of ciudades.entries()) {
    console.log(entry);
}

// Values Iterator
// Imprime solo los valores.
for(let value of ciudades.values()) {
    console.log(value);
}

// Keys Iterator
// Devuelve las posiciones de cada elemento en array, la llave en maps, y genera llaves en casos de no existir como es el caso de los Sets.
for(let key of ciudades.keys()) {
    console.log(keys);
}
