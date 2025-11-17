// script.js

// Variable global para el total del pedido
let totalPedido = 0;
let carrito = [];

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Obtener todos los botones "Añadir al Pedido"
    const botonesAñadir = document.querySelectorAll('.add-to-cart');
    const widgetCarrito = document.getElementById('cart-widget');
    const resumenTotal = document.getElementById('resumen-total');
    const cartTotal = document.getElementById('cart-total');
    const cartItems = document.getElementById('cart-items');
    const botonConfirmar = document.getElementById('confirm-order');

    // 2. Añadir event listeners a todos los botones
    botonesAñadir.forEach(boton => {
        boton.addEventListener('click', function() {
            // Extraer precio y nombre del atributo data-precio
            const precio = parseFloat(this.getAttribute('data-precio'));
            const nombre = this.getAttribute('data-nombre');
            
            // Llamar a la función para añadir al carrito
            añadirAlCarrito(nombre, precio, this);
        });
    });

    // 3. Función para añadir items al carrito
    function añadirAlCarrito(nombre, precio, elemento) {
        // Sumar al total
        totalPedido += precio;
        
        // Añadir item al array del carrito
        carrito.push({ nombre, precio });
        
        // Actualizar la interfaz
        actualizarInterfaz();
        
        // Efecto visual de confirmación
        efectoVisualConfirmacion(elemento);
        
        // Mostrar el widget del carrito si es el primer item
        if (carrito.length === 1) {
            mostrarWidgetCarrito();
        }
    }

    // 4. Actualizar toda la interfaz de usuario
    function actualizarInterfaz() {
        // Actualizar el total en el resumen principal
        resumenTotal.textContent = `Total: BS ${totalPedido}`;
        
        // Actualizar el total en el widget flotante
        cartTotal.textContent = `BS ${totalPedido}`;
        
        // Actualizar los items en el widget del carrito
        actualizarItemsCarrito();
    }

    // 5. Actualizar la lista de items en el widget del carrito
    function actualizarItemsCarrito() {
        cartItems.innerHTML = '';
        
        carrito.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <span>${item.nombre}</span>
                <span>BS ${item.precio}</span>
            `;
            cartItems.appendChild(itemElement);
        });
    }

    // 6. Efecto visual al añadir al carrito
    function efectoVisualConfirmacion(elemento) {
        // Encontrar el contenedor del menú-item
        const menuItem = elemento.closest('.menu-item');
        
        // Añadir clase de resaltado
        menuItem.classList.add('clase-resaltada');
        
        // Remover la clase después de la animación
        setTimeout(() => {
            menuItem.classList.remove('clase-resaltada');
        }, 500);
    }

    // 7. Mostrar el widget del carrito
    function mostrarWidgetCarrito() {
        widgetCarrito.classList.add('mostrar');
    }

    // 8. Función para confirmar pedido por WhatsApp
    botonConfirmar.addEventListener('click', function() {
        if (carrito.length === 0) {
            alert('¡Añade algunos platos a tu pedido primero!');
            return;
        }
        
        enviarPedidoWhatsApp();
    });

    // 9. Función para enviar pedido por WhatsApp
    function enviarPedidoWhatsApp() {
        let mensaje = '¡Hola! Me gustaría hacer el siguiente pedido:\n\n';
        
        // Añadir cada item del carrito al mensaje
        carrito.forEach(item => {
            mensaje += `• ${item.nombre} - BS ${item.precio}\n`;
        });
        
        mensaje += `\n💰 TOTAL: BS ${totalPedido}\n`;
        mensaje += `📍 Dirección de entrega: Av. las americas`;
        
        // Codificar el mensaje para URL
        const mensajeCodificado = encodeURIComponent(mensaje);
        
        // Crear enlace de WhatsApp
        const whatsappUrl = `https://wa.me/59174851640?text=${mensajeCodificado}`;
        
        // Abrir en nueva pestaña
        window.open(whatsappUrl, '_blank');
    }

    // 10. Animaciones adicionales para los items del menú
    const menuItems = document.querySelectorAll('.menu-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    menuItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });

    console.log('Sistema de pedidos de LA CABAÑA cargado correctamente 🍴');
});