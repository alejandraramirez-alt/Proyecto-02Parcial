// Selección de elementos
const btnRojo = document.getElementById('btnColorRed');
const btnGris = document.getElementById('btnColorGray');
const botonCarrito = document.getElementById('cartButton');
const contenedorImagen = document.getElementById('productImage');

// Lógica para el botón Rojo
btnRojo.onclick = function() {
    botonCarrito.style.backgroundColor = 'red';
    // Usando .jpg como en tu carpeta para el rojo
    contenedorImagen.style.backgroundImage = "url('red-benz.jpg')";
};

// Lógica para el botón Gris
btnGris.onclick = function() {
    botonCarrito.style.backgroundColor = '#007bff';
    // Usando .jpeg como en tu carpeta para el gris
    contenedorImagen.style.backgroundImage = "url('gray-benz.jpeg')";
};