/*
    Eventos
*/

// document.addEventListener(``) -> Permite "capturar" eventos.
document.addEventListener(`DOMContentLoaded`, () => 
    console.log(`Documento HTML listo.`) // Evento más utilizado, se ejecuta recién cuando se termina de cargar todo.
);

/* 
    Eventos relacionados con el mouse.
    click -> El usuario clickea sobre un elemento.
    mouseenter -> El usuario posiciona el cursor sobre un elemento.
    mouseout -> El usuario mueve el cursor fuera de un elemento.
    mouseup -> El usuario suelta el botón de click.
    mousedown -> Similar al click.
    dblclick -> El usuario realiza doble click.
    Y hay más...
*/

const nav = document.querySelector(`#bienvenida`); 

nav.addEventListener(`click`, () => {
    console.log(`Han hecho click...`)
});

nav.addEventListener(`mouseenter`, () => {
    console.log(`Cursor encima del cartel...`)

    nav.style.backgroundColor = `green`;
});

nav.addEventListener(`mouseout`, () => {
    console.log(`El cursor se fue de encima del cartel...`)

    nav.style.backgroundColor = `red`;
});

/* 
    Eventos relacionados con el teclado.
    keydown -> Se ejecuta cuando el usuario presiona una tecla.
    keyup -> Se ejecuta cuando el usuario presiona y luego suelta la tecla.
    blur -> Se ejecuta cuando el usuario hace click fuera de la zona de escritura.
    copy -> Se ejecuta cuando el usuario hace copiar.
    paste -> Se ejecuando cuando el usuario hace pegar.
    cut -> Se ejecuta cuando el usuario hace cortar.
    input -> Se ejecuta cuando el usuario utiliza el teclado, abarca todos, salvo el blur.
*/

const txt = document.querySelector(`#texto`);

txt.addEventListener(`input`, (nombreCualquiera) => {  // Entre los paréntesis se puede pasar el evento que sucede con algún nombre: e, evt
                                                       // son los recomendados.
    if(nombreCualquiera.target.value === `asd`) {      // con .target.value -> lee lo que el usuario esta tipeando y lo muestra en consola.
        console.log(`Palabra correcta.`);
    } else {
        console.log(`Error.`);
    }
});

/*
    Eventos propios de formulario.
    submit -> EL usuario presiona el botón de submit.
*/
const form = document.querySelector(`#form`);

form.addEventListener(`submit`, (e) => {
    e.preventDefault();                                // Previene la acción por default del navegador. 
});

/*
    Evento relacionado con el scroll del mouse.
*/
window.addEventListener(`scroll`, () => {
    console.log(`Scrolling...`);
});

/*
    Event Bubbling
    Eventos que se propagan por varios lugares dando resultados no deseados.
    Solución:
    1) .stopPropagation() -> Método de eventos.
    2) Delegation: Usando .target.classList.contains en conjunto con If para limitar el alcance.
    3) Por método: Como método de un objeto al generar contenido HTML desde JS. 
*/