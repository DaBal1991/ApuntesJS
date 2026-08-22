/*
    Funciones
*/

// Estructura
/*
    function nombre(paramétros) {
        cuerpo
    }

    paramétros = valores que recibe la función.
    argumentos = valores reales que le pasan a la función como paraḿetros.
*/

const numeroUno = 2;
const numeroDos = 4;

// Function declaration
// JS se ejecuta en dos etapas, creación y ejecución.
function sumar(a, b) {
    console.log(a + b);
}

sumar(numeroUno, numeroDos);

// Function expression
// Es omitida en la creación por ser interpretado como una variable y no como función.
const saludo = function saludar() {
    console.log(`Hola mundo.`);
}

saludo();

// Función Vs. Método
const ejemploUno = 20;
const ejemploDos = "20";
parseInt(ejemploDos); // Función.
numeroUno.toString(); // Método -> función propia de una clase/objeto.

// Paramétros por default. En JS se puede definir que debe utilizar en caso de que no se pase argumento alguno.
function saludar(nombre = `Desconocido`, apellido = `No tiene apellido`) {
    console.log(`Hola ${nombre} ${apellido}`)
}

saludar(`Jorge`);

// Comunicación entre funciones.
iniciar();
function iniciar() {
     console.log(`Iniciando ejemplo...`);

     segundaFuncion();
}

function segundaFuncion() {
    console.log(`Mensaje directo desde la segunda función invocada desde iniciar()`);
}

// Funciones que retornar valores.
function multiplicar(a, b) {
    return a*b;
}

const resultado = multiplicar(numeroUno, numeroDos);
console.log(resultado);

let total = 0;
function acumular(valor) {
    return total += valor;
}

total = acumular(100);
total = acumular(200);
total = acumular(300);

console.log(total);

// Métodos de objetos, en JS -> Métodos de propiedades de un objeto.
const persona = {
    saludar: function(nombre) {
        console.log(`Hola ${nombre}!`);
    }
}

persona.saludar(`Pepe`);

/* 
    Arrow functions
    Forma clásica:

    const aprendiendo = function() {
        console.log(`Aprendiendo JavaScript...`);
    }
    
    Forma arrow function:
    Funciones de una sola línea admite la omisión de llaves y dan por implícito el return.
   
    const aprendiendo = () => `Aprendiendo JavaScript...`;
*/

const ejemploArrow = (nombre) => `Hola ${nombre}`; // Con un solo parámetro los parentesis son opcionales...

console.log(ejemploArrow(`Test`));

// Arrow con forEach y map
const carroCompras = [ 
    {nombre: `Harina`}, 
    {nombre: `Caramelos`}, 
    {nombre: `Azúcar`}];

carroCompras.forEach(producto => console.log(producto.nombre));
carroCompras.map(producto => console.log(producto.nombre));

const personaDos = {
    direccion: ``,

    // Setter -> agrega o modifica valores
    set nuevaDireccion(nuevaDireccion) {
        this.direccion = nuevaDireccion;
    },
    // Getter -> obtiene valores
    get obtenerDireccion() {
        console.log(`${this.direccion}`);
    }
};

personaDos.nuevaDireccion = `Calle Falsa 123`;
personaDos.obtenerDireccion;