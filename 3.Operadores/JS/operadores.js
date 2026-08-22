const numeroUno = 20;
const numeroDos = "20";

console.log(numeroUno > numeroDos); // false

// Comparar si dos valores son iguales
console.log(numeroUno == numeroDos); // == Chequea solo el valor (Comparación no estricta).
console.log(numeroUno === numeroDos); // === Chequea el valor y el tipo de dato (Comparación estricta).
console.log(typeof numeroUno);
console.log(typeof numeroDos);

let valorUndefined;
let valorNull = null;

console.log(valorUndefined == valorNull); // true -> JS entiende que son iguales, cuando no lo son, por lo que se recomienda usar la comparación estricta.
console.log(valorUndefined === valorNull); // false