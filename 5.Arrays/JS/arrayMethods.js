/*
    Array Methods
*/

const marcasAutos = [`Ford`, `FIAT`, `Volkswagen`, `Porsche`, `Ferrari`, `Renault`, `Citroen`, `SEAT`];

const libros = [
    {id: 1, nombre: `Crimen y castigo`, autor: `Fiodor Dostoievski`, precio: 300},
    {id: 2, nombre: `Guerra y paz`, autor: `Lev Tolstoi`, precio: 1000},
    {id: 3, nombre: `Taras Vulva`, autor: `Nikolai Gogol`, precio: 100},
    {id: 4, nombre: `Lolita`, autor: `Vladimir Nabokov`, precio: 200},
];

const librosDos = [
    {id: 5, nombre: `Los demonios`, autor: `Fiodor Dostoievski`, precio: 400}
]

// includes -> Verifica si un valor existe en un array, devuelve true o false.
const resultado = marcasAutos.includes(`Porsche`);
console.log(resultado); // true

// some -> Funciona como includes pero se puede utilizar en arrays de objetos o arrays normales.
const existe = libros.some(libro => libro.nombre === `Moby Dick`);
console.log(existe); // false

// findIndex -> Busca y encuentra la posición de un valor en el índice de un array.
const pos = marcasAutos.findIndex(marcaAuto => marcaAuto === `Volkswagen`);
console.log(pos); // 2

// reduce -> Aplica una función reductora: toma una gran cantidad de datos y la reduce a uno solo.
// Sintaxis : (valorInicial, sobreDondeOpera)
let totalCompra = libros.reduce((totalCompra, libro) => totalCompra + libro.precio, 0);
console.log(totalCompra); // 1600

// filter -> Crea un nuevo array basado en el parámetro evaluado.
const filtrado = libros.filter(libro => libro.precio > 500);
console.log(filtrado);

// find -> Crea un nuevo array basado en la condición que se pasa, solo retorna el primer elemento que encuentra.
const buscado = libros.find(libro => libro.id === 2);
console.log(buscado); // {id: 2, nombre: `Guerra y paz`, autor: `Lev Tolstoi`, precio: 1000},

// every -> Todos los elementos deben cumplir la condición para que retorne true.
const comprobacion = libros.every(libro => libro.precio <= 1000);
console.log(comprobacion); // true

// concat -> Une dos arrays o arrays de objetos, fusionandolos.
const librosTres = libros.concat(librosDos);
console.log(librosTres);
const librosCuatro = [... libros, ... librosDos]; // Mismo resultado que concat, pero usando spread operator.
console.log(librosCuatro);