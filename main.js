// Motor del Simulador
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const cargarProductos = async () => {
    try {
        const resp = await fetch('productos.json');
        const productos = await resp.json();
        const contenedor = document.getElementById("contenedor-productos");
        
        contenedor.innerHTML = "";
        productos.forEach(p => {
            const div = document.createElement("div");
            div.className = "card";
            div.innerHTML = `
                <h3>${p.nombre}</h3>
                <p>Precio: $${p.precio}</p>
                <button onclick="agregarAlCarrito(${p.id})">Agregar</button>
            `;
            contenedor.append(div);
        });
    } catch (error) {
        console.error("Error al cargar:", error);
    }
};

window.agregarAlCarrito = async (id) => {
    const resp = await fetch('productos.json');
    const productos = await resp.json();
    const prod = productos.find(p => p.id === id);
    carrito.push(prod);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
    Toastify({ text: `${prod.nombre} agregado`, duration: 1500 }).showToast();
};

const actualizarContador = () => {
    document.getElementById("cuenta-carrito").innerText = carrito.length;
};

document.getElementById("ver-carrito").onclick = () => {
    const total = carrito.reduce((acc, p) => acc + p.precio, 0);
    Swal.fire({
        title: 'Carrito',
        text: `Total: $${total}`,
        showCancelButton: true,
        confirmButtonText: 'Finalizar',
        cancelButtonText: 'Vaciar'
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire("¡Éxito!", "Compra confirmada", "success");
            vaciar();
        } else if (result.dismiss === Swal.DismissReason.cancel) {
            vaciar();
        }
    });
};

const vaciar = () => {
    carrito = [];
    localStorage.clear();
    actualizarContador();
};

cargarProductos();
actualizarContador();