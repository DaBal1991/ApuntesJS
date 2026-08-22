/*
    Objeto Date()
*/
let valor;
const hoy = new Date();
valor = hoy;
console.log(valor)
valor = hoy.getFullYear();
console.log(`Año actual: ${valor}`);
valor = hoy.getMonth();
console.log(`Mes actual: ${valor}`);

/*
    Otros
    getHour() -> Devuelve solo las horas del horario que se hizo la consulta.
    getMinutes() -> Devuelve los minutos del horario que se hizo la consulta.
    getTime() -> Tiempo transcurrido desde 1970.
    etc.
*/

// MomentJS es una librería que permite formatear fechas, no viene por defecto en JS.