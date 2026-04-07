console.log("JS conectado correctamente");

// JSON
const productos = [
  {
    id: 1,
    nombre: "Auriculares Bluetooth",
    descripcion: "Auriculares inalámbricos con cancelación de ruido.",
    precio: 75.99,
    imagen: "https://www.steren.com.co/media/catalog/product/cache/0236bbabe616ddcff749ccbc14f38bf2/image/22545a64c/audifonos-bluetooth-touch-true-wireless-con-active-noise-cancelling-y-enviromental-noise-cancelling.jpg",
    reseñas: [
      {
        usuario: "Sara Ruiz",
        texto: "¡Excelente calidad de sonido!",
        fecha: "2025-09-01"
      }
    ]
  },
  {
    id: 2,
    nombre: "Reloj Inteligente",
    descripcion: "Reloj con monitor de actividad física.",
    precio: 120,
    imagen: "https://m.media-amazon.com/images/I/81Uw1RKHbdL._AC_UF894,1000_QL80_.jpg",
    reseñas: []
  }

];

productos.push(
  {
    id: 3,
    nombre: "Webcam HD",
    descripcion: "Cámara web de alta definición.",
    precio: 45.5,
    imagen: "https://i5.walmartimages.com/seo/Webcam-HD-1080p-Web-Camera-USB-PC-Computer-Webcam-Microphone-Laptop-Desktop-Full-HD-Camera-Video-Webcam-360-Degree-Widescreen-Pro-Streaming-Webcam-Re_e5c87ea6-3fbe-42aa-8d2c-706387b5c410.eee7b85cd3e6ce64d1d40644d5f18b23.jpeg",
    reseñas: []
  },
  {
    id: 4,
    nombre: "Mouse Gamer",
    descripcion: "Mouse con luces RGB.",
    precio: 55,
    imagen: "https://media.falabella.com/sodimacCO/509578_1/w=1500,h=1500,fit=cover",
    reseñas: [{
        usuario: "Camilo Lozano",
        texto: "¡Me encanta como alumbra, es muy ergonómico!",
        fecha: "2026-02-16"
      }]
  },
  {
    id: 5,
    nombre: "Teclado Mecánico",
    descripcion: "Teclado para gaming.",
    precio: 99.99,
    imagen: "https://clonesyperifericos.com/wp-content/uploads/2026/02/KUMARA_NEGRO_SW_BLUE_2.jpg",
    reseñas: [{
        usuario: "Luis Sanchez",
        texto: "Es perfecto para jugar por horas!",
        fecha: "2024-07-20"
      }]
  },
  {
  id: 6,
  nombre: "Parlante Bluetooth",
  descripcion: "Sonido potente y portátil.",
  precio: 85.0,
  imagen: "https://images.rappi.com/products/338505796662_awimxnvorsqv_809622200633_ueljfqozakkqsc_7709984584348_1.jpg",
  reseñas: [
    { usuario: "María", texto: "Suena durísimo para el tamaño que tiene.", fecha: "2024-06-12" },
    { usuario: "Juan", texto: "Lo llevo a todas partes, muy práctico.", fecha: "2024-05-30" }
  ]
},
{
  id: 7,
  nombre: "Tablet 10''",
  descripcion: "Ideal para estudiar y ver contenido.",
  precio: 250.0,
  imagen: "https://www.macovers.com.co/storage/2023/02/iPad-10.9-10ma-Generacion-256GB-rosa-apple-macovers-cali-colombia.png",
  reseñas: [
    { usuario: "Camila", texto: "Perfecta para tomar apuntes en clase.", fecha: "2024-04-18" },
    { usuario: "Diego", texto: "La batería dura bastante.", fecha: "2024-03-27" }
  ]
},
{
  id: 8,
  nombre: "Disco Duro Externo 1TB",
  descripcion: "Almacenamiento seguro y rápido.",
  precio: 95.0,
  imagen: "https://tauretcomputadores.com/images/products/Product_202412171145251038741052.1TB%20PERFIL.webp",
  reseñas: [
    { usuario: "Andrés", texto: "Transferencias rápidas, recomendado.", fecha: "2024-02-14" },
    { usuario: "Luisa", texto: "Me sirvió para guardar todos mis proyectos.", fecha: "2024-01-29" }
  ]
},
{
  id: 9,
  nombre: "Router WiFi",
  descripcion: "Conexión estable y de alta velocidad.",
  precio: 70.0,
  imagen: "https://i.blogs.es/477dc1/router/450_1000.webp",
  reseñas: [
    { usuario: "Santiago", texto: "La señal llega a toda la casa.", fecha: "2024-06-01" },
    { usuario: "Valentina", texto: "Se acabaron los problemas de conexión.", fecha: "2024-05-19" }
  ]
},
{
  id: 10,
  nombre: "Micrófono USB",
  descripcion: "Perfecto para streaming y grabaciones.",
  precio: 110.0,
  imagen: "https://media.falabella.com/sodimacCO/685922_01/w=1500,h=1500",
  reseñas: [
    { usuario: "Felipe", texto: "El audio es súper limpio.", fecha: "2024-03-10" },
    { usuario: "Natalia", texto: "Ideal para mis clases virtuales.", fecha: "2024-02-25" }
  ]
},
{
  id: 11,
  nombre: "Base Refrigerante Laptop",
  descripcion: "Mantén tu laptop fresca.",
  precio: 40.0,
  imagen: "https://clonesyperifericos.com/wp-content/uploads/2022/08/1-20.jpg",
  reseñas: [
    { usuario: "Daniel", texto: "Mi laptop ya no se calienta tanto.", fecha: "2024-04-05" },
    { usuario: "Paula", texto: "Silenciosa y funcional.", fecha: "2024-03-22" }
  ]
},
{
  id: 12,
  nombre: "Lámpara LED RGB",
  descripcion: "Iluminación ambiental personalizable.",
  precio: 35.0,
  imagen: "https://exitocol.vtexassets.com/arquivos/ids/24252768/mini-lampara-led-rgb-portatil-iluminacion-de-video-live-n69.jpg?v=638603678296570000",
  reseñas: [
    { usuario: "Kevin", texto: "Le da un ambiente brutal a mi cuarto.", fecha: "2024-06-08" },
    { usuario: "Laura", texto: "Me encantan los colores, muy bonita.", fecha: "2024-05-11" }
  ]
}

  
);



const catalogo = document.getElementById("catalogo");

// CREAR PRODUCTOS
productos.forEach(producto => {

  const card = document.createElement("div");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = producto.imagen;

  const nombre = document.createElement("h2");
  nombre.textContent = producto.nombre;

  const descripcion = document.createElement("p");
  descripcion.textContent = producto.descripcion;

  const precio = document.createElement("p");
  precio.textContent = "$" + producto.precio;

  // BOTÓN CARRITO
  const boton = document.createElement("button");
  boton.textContent = "Agregar al carrito";

  boton.addEventListener("click", () => {
    boton.textContent = "Agregado";
    boton.disabled = true;
    boton.style.backgroundColor = "gray";
  });

  // BOTÓN RESEÑAS
  const btnReseñas = document.createElement("button");
  btnReseñas.textContent = "Ver reseñas";
  const contenedorReseñas = document.createElement("div");
  contenedorReseñas.classList.add("reseñas");

  if (producto.reseñas.length === 0) {
    contenedorReseñas.textContent = "Sin reseñas";
  } else {
    producto.reseñas.forEach(r => {
      const p = document.createElement("p");
      const usuario = document.createElement("strong");
usuario.textContent = r.usuario;

const texto = document.createElement("span");
texto.textContent = " - " + r.texto;

const fecha = document.createElement("small");
fecha.textContent = " (" + r.fecha + ")";

const cont = document.createElement("p");

cont.appendChild(usuario);
cont.appendChild(texto);
cont.appendChild(fecha);

contenedorReseñas.appendChild(cont);
      contenedorReseñas.appendChild(p);
    });
  }

  btnReseñas.addEventListener("click", () => {
  const visible = contenedorReseñas.style.display === "block";

  contenedorReseñas.style.display = visible ? "none" : "block";
  btnReseñas.textContent = visible ? "Ver reseñas" : "Ocultar reseñas";
});

  // ARMAR CARD
  card.appendChild(img);
  card.appendChild(nombre);
  card.appendChild(descripcion);
  card.appendChild(precio);
  card.appendChild(boton);
  card.appendChild(btnReseñas);
  card.appendChild(contenedorReseñas);

  catalogo.appendChild(card);
});