/* 
    Strings (Representación de texto)
*/

const ejemplo = `Test`;
const ejemploDos = String(`Hola mundo.`);
const ejemploTres = new String(`El rápido zorro marrón.`); // String creado como object.

console.log(ejemplo);
console.log(ejemploDos);
console.log(ejemploTres);

// Métodos
// length -> Devuelve cantidad de carácteres del string.
console.log(ejemploTres.length); // 23

// includes -> Devuelve true o false si el string existe.
console.log(ejemploTres.includes(`zorro`)); // true

// indexOf -> Devuelve la posición donde empezaría el string buscado.
console.log(ejemploTres.indexOf(`zorro`)); // 10

// concat -> Concatena dos strings distintos.
console.log(ejemploDos.concat(" " + ejemploTres)); // Hola mundo. El rápido zorro marrón.
console.log(`${ejemploDos} ${ejemploTres}`) // Hola mundo. El rápido zorro marrón.

// trimStart -> Elimina el espacio en blanco al inicio de una cadena.
console.log(`               Hola`.trimStart()); // Hola

// trimEnd -> Elimina el espacio en blanco al final de una cadena.
console.log(`Hola                                  `.trimEnd()) // Hola

// trim -> Elimina en ambas direcciones.
console.log(`        Hola           `.trim()); // Hola

// replace -> Reemplaza una parte de la cadena por otra nueva.
console.log(ejemploDos.replace(`Hola`, `Adiós`)); // Adiós mundo.

// slice -> Permite cortar una parte de una cadena entre posInicial y posFinal, o bien, desde posInicial hasta el final (si no aclara).
console.log(ejemploTres.slice(0, 15)); // El rápido zorro

// substring -> Alternativa a slice (Si las posiciones están invertidas, substring intenta hacer algo, mientras Slice no hace nada).
console.log(ejemploTres.substring(0, 15)); // El rápido zorro

// repeat -> Permite repetir una cadena de texto una X cantidad de veces.
console.log(`${ejemplo} `.repeat(3)); // Test Test Test 

// split -> Divide una cadena en razón de un carácter que permita determinar a partir de que dividir.
console.log(ejemploTres.split(" ")); // Array(4) [ "El", "rápido", "zorro", "marrón." ]

// toUpperCase -> Convierte en mayúsculas toda la cadena.
console.log(ejemploTres.toLocaleUpperCase()); // EL RÁPIDO ZORRO MARRÓN.

// toLowerCase -> Convierte a minúsculas toda la cadena.
console.log(ejemploTres.toLocaleLowerCase()); // el rápido zorro marrón.

// toString -> convierte una variable a cadena.
const precio = 300;
console.log(precio) // 300 (variable númerica)
console.log(precio.toString()) // (variable cadena)