// Ejercicio 1: Array de frutas con ruta de imagen
const frutas = [
    { id: 1, nombre: 'Ananá', precio: 10, ruta_img: 'img/anana.jpg' },
    { id: 2, nombre: 'Arandano', precio: 30, ruta_img: 'img/arandano.jpg' },
    { id: 3, nombre: 'Banana', precio: 50, ruta_img: 'img/banana.jpg' },
    { id: 4, nombre: 'Frambuesa', precio: 70, ruta_img: 'img/frambuesa.png' },
    { id: 5, nombre: 'Frutilla', precio: 20, ruta_img: 'img/frutilla.jpg' },
    { id: 6, nombre: 'Kiwi', precio: 15, ruta_img: 'img/kiwi.jpg' },
    { id: 7, nombre: 'Mandarina', precio: 18, ruta_img: 'img/mandarina.jpg' },
    { id: 8, nombre: 'Manzana', precio: 12, ruta_img: 'img/manzana.jpg' },
    { id: 9, nombre: 'Naranja', precio: 8, ruta_img: 'img/naranja.jpg' },
    { id: 10, nombre: 'Pera', precio: 40, ruta_img: 'img/pera.jpg' },
    { id: 11, nombre: 'PomeloAmarillo', precio: 25, ruta_img: 'img/pomelo-amarillo.jpg' },
    { id: 12, nombre: 'Sandia', precio: 22, ruta_img: 'img/sandia.jpg' },
];

// Ejercicio 2 -> datos del alumno
const alumno = { nombre: 'Teo', dni: 46288707, apellido: 'Vidal' };

function imprimirDatosAlumno() {
    // Lo paso por consola
    console.log(`Nombre: ${alumno.nombre} Apellido: ${alumno.apellido} - DNI: ${alumno.dni}`);

    // También lo muestro en el nav de la página
    const nav = document.querySelector('#mainNav');
    if (nav) {
        nav.textContent = `${alumno.nombre} ${alumno.apellido}`;
    }
    // Mostrar nombre en el header (span#alumnoNombre)
    const nombreSpan = document.querySelector('#alumnoNombre');
    if (nombreSpan) {
        nombreSpan.textContent = `${alumno.nombre} ${alumno.apellido}`;
    }
}
//////EJERCICIO 3: La funcion se fija que el contenedor frutas exista, 
// si existe usa el array para generar el html. con map itero 
// las frutas y creo un template y formato que quiero que tengan 
// todas las frutas, (precio,imagen,nombre,etc) con join concatenho 
// todos los html en uno solo y lo inserto en el contenedor. 
// Despues le asigno a cada boton un event listener para que al hacer click
// se agregue la fruta al carrito.
function mostrarFrutas(lista = frutas) {
    if (!contenedorFrutas) return;
    contenedorFrutas.innerHTML = lista.map(f => `
    <div class="card-producto">
        <img src="${f.ruta_img}" alt="${f.nombre}">
        <h3>${f.nombre}</h3>
        <p>$${f.precio}</p>
        <button data-id="${f.id}">Agregar al carrito</button>
    </div>
    `).join('');

    contenedorFrutas.querySelectorAll('button[data-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = Number(btn.dataset.id);
            agregarACarrito(id);
        });
    });
}



let carrito = [];//inicializo el carito vacio

// EJERCICIO 6: guardarCarrito con LocalStorage.setitem como vimos en clase y guardado con .getitem
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// EJERCICIO 6: cargarCarrito() -> carga el carrito desde localStorage
function cargarCarrito() {
    const guardado = localStorage.getItem('carrito');
    if (guardado) {
        try {
            carrito = JSON.parse(guardado);
        } catch (e) {
            carrito = [];
        }
    } else {
        carrito = [];
    }
}

// EJERCICIO 5: agregarACarrito() -> añade un producto al carrito
function agregarACarrito(id) {
    const fruta = frutas.find(f => f.id === id);
    if (fruta) {
        carrito.push(fruta);


        guardarCarrito();
        mostrarCarrito();
        actualizarContador();
    }
}

// EJERCICIO 5: eliminarProducto
function eliminarProducto(id) {
    const idx = carrito.findIndex(item => item.id === id);
    if (idx !== -1) {
        carrito.splice(idx, 1);
        guardarCarrito();
        mostrarCarrito();
        actualizarContador();
    }
}

// EJERCICIO 9: vaciarCarrito con una lista vacia
function vaciarCarrito() {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
    actualizarContador();
}

// EJERCICIO 7: actualizarContador 
function actualizarContador() {
    const span = document.querySelector('#cartCount');
    if (span) span.textContent = `CANTIDAD DE PRODUCTOS: ${carrito.length}`;
    const totalSpan = document.querySelector('#totalCarrito');
    if (totalSpan) {
        const total = carrito.reduce((s, p) => s + Number(p.precio), 0);
        totalSpan.textContent = total;
    }
}

// EJERCICIO 5: mostrarCarrito
function mostrarCarrito() {
    const ul = document.querySelector('#contenedorCarrito');
    if (!ul) return; //Nuevamente validacion de que exista
    ul.innerHTML = ''; //Arranco el ul vacio
    carrito.forEach(item => {
        const li = document.createElement('li');//creo el li
        li.className = 'bloque-item';

        const p = document.createElement('p');
        p.className = 'nombre-item';
        p.textContent = `${item.nombre} - $${item.precio}`;

        const btn = document.createElement('button');
        btn.className = 'boton-eliminar';
        btn.textContent = 'Eliminar';
        btn.addEventListener('click', () => eliminarProducto(item.id));
        //En clase se hizom todo junto tipeando el formato del HTML, me parece mas prolijo asi
        li.appendChild(p);//appendeo todo lo que armé recién
        li.appendChild(btn);
        ul.appendChild(li);//Apendeo cada elemento a la lista
    });
    actualizarContador();
}

// EJERCICIO 4: filtrarProductos() -> configura el filtro en tiempo real
// Es Case Sensitive
//  (hay q llamarla desde un listener)

function filtrarProductos() {
    const valor = barraBusqueda ? barraBusqueda.value.trim().toLowerCase() : '';
    const productosFiltrados = frutas.filter(f => f.nombre.toLowerCase().includes(valor));
    mostrarFrutas(productosFiltrados);
}
function BotonesOrdenar() {
    const btnNombre = document.querySelector('#ordenNombre');
    const btnPrecio = document.querySelector('#ordenPrecio');

    if (btnNombre) btnNombre.addEventListener('click', () => {
        frutas.sort((a,b) => a.nombre.localeCompare(b.nombre));
        mostrarFrutas();
    });
    if (btnPrecio) btnPrecio.addEventListener('click', () => {
        frutas.sort((a,b) => a.precio - b.precio);
        mostrarFrutas();
    });
}

// EJERCICIO 9: conecta el botón de vaciar carrito
function BotonVaciarCarrito() {
    const vaciarBtn = document.querySelector('#vaciarCarrito');
    if (vaciarBtn) vaciarBtn.addEventListener('click', vaciarCarrito);
}


function init() {

    imprimirDatosAlumno();
    cargarCarrito();
    mostrarFrutas();
    mostrarCarrito();
    if (barraBusqueda) barraBusqueda.addEventListener('input', filtrarProductos);
    BotonesOrdenar();
    BotonVaciarCarrito();

    // actualizar contador inicial
    actualizarContador();
}
///Los elementos del DOM que use
const contenedorFrutas = document.querySelector('#contenedorFrutas');
const contenedorCarrito = document.querySelector('#contenedorCarrito');
const barraBusqueda = document.querySelector('#barraBusqueda');
const alumnoNombreSpan = document.querySelector('#alumnoNombre');
const cartCountSpan = document.querySelector('#cartCount');
const btnOrdenNombre = document.querySelector('#ordenNombre');
const btnOrdenPrecio = document.querySelector('#ordenPrecio');


init()
