/*
    DOM (Document Object Model)
    >Anteriormente JS solo se limita al DOM, hoy día es un lenguaje con múltiples usos.
    >Document <- Objeto principal del DOM que contiene a root.
    >Root (HTML) <- Contiene los elementos <body> y <head>, cada elemento contiene sus propios subelementos en particular.
*/

let elemento;

// document <- Objeto de JS que es todo el HTML.
// Ejemplos de acceso a distintos elementos del HTML.
elemento = document.all; // Todos los elementos que hacen al HTML.
console.log(elemento);
elemento = document.head; // Accede al elemento head del HTML.
console.log(elemento);
elemento = document.body; // Accede al elemento body del HTML.
console.log(elemento);
elemento = document.forms // Accede a los elementos forms del HTML, se puede utilizar un índice para específicar que formulario.
console.log(elemento);

console.log(`---------------`);

// Seleccionar elementos por clase (Case sensitive)
console.log(`Devolviendo los clase "contenido": `)
const contenedores = document.getElementsByClassName(`contenido`); // Retorna todos los elementos de la clase.
console.log(contenedores); // Si una clase no existe retorna una suerte de array vacío.

console.log(`---------------`);

// Seleccionar elementos por id (Case sensitive)
console.log(`Devolviendo elemento por id: `);
const formulario = document.getElementById(`formulario`); // Retorna un elemento único.
console.log(formulario);

console.log(`---------------`);

/*
    querySelector
    >Retorna un elemento, el primero que encuentra, y permite seleccionar ids, clases, etc.
    >Sintaxis similar a CSS en el selector ( ).
    . -> refiere a una clase.
    # -> refiere a un id.
    .ejemplo.otro.nth-child(x) -> Admite la sintaxis de padre-hijo. 
*/
console.log(`Probando querySelector: `);
const imagen = document.querySelector(`#imagen`);
console.log(imagen);

console.log(`---------------`);
console.log(`Probando querySelectorAll: `);
const contenedoresAll = document.querySelectorAll(`.contenido`); // Retorna todos los elementos que cumplan la condición del selector.
console.log(contenedoresAll);

// Si una clase no existe retornan una suerte de array vacío.

// Modificando el HTML desde JS.
// innerText -> Solo trae el texto, no puede traer aquellos que son sujetos a hidden por CSS.
// textContent -> Solo trae el texto, incluso si esta hidden por CSS.
// innerHTML -> Trae el HTML contenido.
const anuncio = document.querySelector(`#bienvenida`).innerHTML = `Adiós mundo.`;
const modImagen = document.querySelector(`#imagen img`);
modImagen.src = `src/linux.png`;

// Modificando el CSS desde JS.
// En JS las propiedades CSS que usan guion se juntan las palabras y usan camel case.
const anuncioColor = document.querySelector(`#bienvenida`);
anuncioColor.style.backgroundColor = `red`; // Cambiando el background-color de CSS de verde a rojo.
anuncioColor.style.textTransform = `uppercase`;
anuncioColor.style.fontFamily = `Arial`;

/*
    Traversing the DOM (Recorriendo el DOM)
    >firstElementChild -> Trae el primer elemento.
    >lastElementChild -> Trae el último elemento.
    >childNodes -> Espacios en blanco (saltos de línea) se convierten en elementos.
    >children -> Lista todos los elementos reales, omite espacios en blanco (saltos de línea) -> Se puede mover a través de un índice [x].
    >Usando children y los índices permite el desplazamiento a través del DOM, encadenamiento de children, etc.
    >JS permite ir tanto de padre a hijo: children. 
    >De hijo a padre parentElement.
    >De hermano a hermano: nextElementSibling.
*/

/* 
    Eliminar elementos del DOM
    Se puede eliminar el elemento por si mismo, o desde el padre.
*/
modImagen.remove() // Eliminado por sí mismo.
// Eliminar desde el padre -> Requiere emplear children hasta la posición deseada y aplicarle .removeChildren.
// Ej: elemento.removeChild(elemento.children[2]);

// Generar HTML desde JS
const enlaceHTML = document.createElement(`a`); // Crea el elemento según la etiqueta ingresada entre paréntesis.
// Agregando propiedades desde JS al elemento HTML
enlaceHTML.textContent = `Nuevo enlace creado desde JS.`;
enlaceHTML.href = `/nuevo-enlace`;
enlaceHTML.onclick = miFuncion; // Sin parentésis como si fuese para HTML.
// prueba.appendChild(enlaceHTML); // append -> Agrega un elemento creado a otro. 
prueba.insertBefore(enlaceHTML, prueba.children[1]); // insertBefore -> Agrega el elemento creado antes que otro elemento. Usa dos argumentos.

function miFuncion() {
    alert(`ES UN ENLACE DE PRUEBA!`);
}

// Construyendo desde JS
const parrafo = document.createElement(`p`);
parrafo.textContent = `Clase`;
parrafo.classList.add(`categoría`, `clase`);
const parrafoDos = document.createElement(`p`);
parrafoDos.textContent = `Tank`;
parrafoDos.classList.add(`rol`);
const parrafoTres = document.createElement(`p`);
parrafoTres.textContent = `GordoTank`;
parrafoTres.classList.add(`nombre`);

// Creando div para los párrafos
const info = document.createElement(`div`);
info.classList.add(`info`);
info.appendChild(parrafo);
info.appendChild(parrafoDos);
info.appendChild(parrafoTres);

// Creando imagen
const imagenPersonaje = document.createElement(`img`);
imagenPersonaje.src = `src/tank.jpg`;
imagenPersonaje.alt = `Personaje de fantasía.`

// Creando card
const card = document.createElement(`div`);
card.classList.add(`card`);

card.appendChild(imagenPersonaje);
card.appendChild(info);

// Insertando en el html...
const contenedorPersonaje = document.querySelector(`#prueba .contenido`);
contenedorPersonaje.appendChild(card);