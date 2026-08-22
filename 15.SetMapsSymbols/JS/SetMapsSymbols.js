/*
    Sets
    Lista de valores sin duplicados, puede almacenar cualquier tipo de dato.
    No usan llave-valor.
*/

const paises = new Set();

paises.add(`Argentina`); 
paises.add(`Moldavia`);
paises.add(`Argentina`); // -> No será agregado por ya existir.
paises.add(`Rusia`);
paises.add(`Brasil`);
paises.add(`España`);

// Los sets son iterables por lo que incluyen el método forEach.
paises.forEach(pais => {
    console.log(pais);
})

console.log(paises.size); // Permite obtener el tamaño del set.
console.log(paises.has(`Moldavia`)); // Devuelve true o false si existe el elemento en el set.
paises.delete(`Moldavia`); // -> Elimina el elemento, en caso de existir, en su defecto devuelve false.
paises.clear(); // -> Limpia todo el set.

// Forma rápida de eliminar duplicados con Set:
const numeros = [2,4,5,6,10,10,10,2,2,2,4,4,99,182];
const sinDuplicados = new Set(numeros);

console.log(`Tamaño del array numeros con repeticiones: `);
console.log(numeros.length);

console.log(`Imprimiendo el array numeros sin duplicados a través de un Set: `);
sinDuplicados.forEach(numero => {
    console.log(numero);
})
console.log(`Tamaño sin repeticiones: ${sinDuplicados.size}`)

/*
    WeakSets
    Solo aceptan objetos y no tiene .size y no son iterables con forEach().
    Tienen los métodos:
    .add()
    .has()
    .delete()
    .clear()
    etc.
*/

/*
    Maps
    Son listas ordenadas con llave - valor.
    Admiten todo tipo de datos.
    Son iterables, cuentan con método .size.
    En forEach si se pide el index, se recibira la llave asociada al valor.
*/

const cliente = new Map([  // Sintaxis de array dentro de array para inicializar múltiples llaves-valor en simúltaneo.
    [`esPremium`, true],
    [`puntaje`, `3500`]
]);

// .set() Permite agregar una llave con su valor a un map.
cliente.set(`nombre`, `Jorge`); // Llave - Valor
cliente.set(`apellido`, `Perez`);

console.log(cliente);
console.log(cliente.has(`apellido`)); // Comprueba que exista la llave, devuelve true o false.
console.log(cliente.get(`nombre`)); // Devuelve el valor asociado a la llave.

/*
    WeakMaps
    Solo acepta objetos.
    No son iterables, ni es posible conocer su extensión.
*/

/*
    Symbols
    Ningún Symbol es igual a otro, nunca.
    Propiedades definidas por Symbol no son iterables.
*/

const ejemplo = Symbol(`1`);
const ejemploDos = Symbol(`1`);

console.log(Symbol(`1`) === Symbol(`1`)); // false
if(ejemplo === ejemploDos) {
    console.log(`Son iguales.`);
} else {
    console.log(`Son distintos.`); // <-- Devuelve esta salida.
}
