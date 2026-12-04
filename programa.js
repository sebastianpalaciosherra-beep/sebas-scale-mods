let precios = [450, 750, 530, 600, 480, 800, 550, 620, 500, 950, 700, 400, 850, 900, 680];
let productos = [
    "Ford Mustang", "Lamborghini Huracan Evo Spyder", "Porsche GT3 RS", 
    "BMW X6", "Skyline", "Lamborghini Urus", "Carro F1", "Range Rover Sport", 
    "Suburban", "McLaren", "Mercedes-Benz Clase G", "Lancer Evolution", 
    "Ferrari 458 Italia", "Tesla", "Audi R8"
];

let seleccionados = [
    false, false, false, false, false, false, false, false, 
    false, false, false, false, false, false, false
];

function seleccionar(numero) {
    let inputCantidad = document.getElementById("cantidad" + numero);
    let boton = document.getElementById("boton" + numero);
    let estado = document.getElementById("estado" + numero);

    let cantidad = parseInt(inputCantidad.value);
    if (isNaN(cantidad) || cantidad < 1) {
        inputCantidad.value = 1;
    }

    seleccionados[numero] = !seleccionados[numero];

    if (seleccionados[numero] === true) {
        boton.textContent = "Seleccionado";
        boton.classList.add("seleccionado");
        estado.textContent = "Agregado al carrito";
        inputCantidad.disabled = true;
    } else {
        boton.textContent = "Seleccionar";
        boton.classList.remove("seleccionado");
        estado.textContent = "No seleccionado";
        inputCantidad.disabled = false;
    }
}

function verCarrito() {
    let total = 0;
    let detalle = "";

    for (let i = 0; i < precios.length; i++) {
        if (seleccionados[i] === true) {
            let cantidad = parseInt(document.getElementById("cantidad" + i).value) || 1;
            let subtotal = cantidad * precios[i];
            total = total + subtotal;
            detalle = detalle + "• " + cantidad + "x " + productos[i] + " - $" + subtotal + " MXN\n";
        }
    }

    if (detalle === "") {
        alert("Tu carrito está vacío. Selecciona al menos un auto a escala.");
    } else {
        alert("CARRITO DE COMPRAS\n\n" + detalle + "\n-------------------------\nSUBTOTAL: $" + total + " MXN");
    }
}

function comprar() {
    let total = 0;
    let detalle = "";

    for (let i = 0; i < precios.length; i++) {
        if (seleccionados[i] === true) {
            let cantidad = parseInt(document.getElementById("cantidad" + i).value) || 1;
            let subtotal = cantidad * precios[i];
            total = total + subtotal;
            detalle = detalle + "• " + cantidad + "x " + productos[i] + " - $" + subtotal + " MXN\n";
        }
    }

    if (detalle === "") {
        alert("El carrito está vacío. Por favor selecciona al menos un auto a escala.");
    } else {
        let confirmar = confirm("TICKET DE COMPRA - SEBAS SCALE MODS\n\n" + detalle + "\n-------------------------\nTOTAL A PAGAR: $" + total + " MXN\n\n¿Deseas confirmar tu compra?");
        
        if (confirmar) {
            alert("¡Compra realizada con éxito! Gracias por comprar en Sebas Scale Mods.");
            for (let i = 0; i < seleccionados.length; i++) {
                if (seleccionados[i] === true) {
                    seleccionar(i);
                    document.getElementById("cantidad" + i).value = 1;
                }
            }
        }
    }
}