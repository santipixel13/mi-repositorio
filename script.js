// 1. Lista de plataformas con imagen y precio referencial
const plataformas = [
  {
    id: "gemini",
    nombre: "Gemini",
    categoria: "ia",
    precio: "Gratis / Plus ~US$ 20/mes",
    imagen: "https://www.google.com/s2/favicons?domain=gemini.google.com&sz=128",
    descripcion: "Asistente de inteligencia artificial de Google para texto, código e imágenes.",
    url: "https://gemini.google.com"
  },
  {
    id: "chatgpt",
    nombre: "ChatGPT",
    categoria: "ia",
    precio: "Gratis / Plus ~US$ 20/mes",
    imagen: "https://www.google.com/s2/favicons?domain=chatgpt.com&sz=128",
    descripcion: "Modelo conversacional de OpenAI para redacción, análisis y programación.",
    url: "https://chatgpt.com"
  },
  {
    id: "netflix",
    nombre: "Netflix",
    categoria: "streaming",
    precio: "Desde ~US$ 7 - 23/mes",
    imagen: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
    descripcion: "Películas, series originales, documentales y contenido internacional.",
    url: "https://www.netflix.com"
  },
  {
    id: "disney",
    nombre: "Disney+",
    categoria: "streaming",
    precio: "Desde ~US$ 8 - 16/mes",
    imagen: "https://www.google.com/s2/favicons?domain=disneyplus.com&sz=128",
    descripcion: "Catálogo de Disney, Pixar, Marvel, Star Wars y National Geographic.",
    url: "https://www.disneyplus.com"
  },
  {
    id: "prime",
    nombre: "Prime Video",
    categoria: "streaming",
    precio: "Desde ~US$ 6 - 15/mes",
    imagen: "https://www.google.com/s2/favicons?domain=primevideo.com&sz=128",
    descripcion: "Series exclusivas, películas y alquiler de estrenos de Amazon.",
    url: "https://www.primevideo.com"
  },
  {
    id: "max",
    nombre: "Max",
    categoria: "streaming",
    precio: "Desde ~US$ 10 - 21/mes",
    imagen: "https://www.google.com/s2/favicons?domain=max.com&sz=128",
    descripcion: "Producciones de HBO, Warner Bros., DC y contenido de entretenimiento.",
    url: "https://www.max.com"
  },
  {
    id: "youtube",
    nombre: "YouTube",
    categoria: "streaming",
    precio: "Gratis / Premium ~US$ 8 - 14/mes",
    imagen: "https://www.google.com/s2/favicons?domain=youtube.com&sz=128",
    descripcion: "Plataforma de videos, transmisiones en vivo, música y tutoriales.",
    url: "https://www.youtube.com"
  },
  {
    id: "crunchyroll",
    nombre: "Crunchyroll",
    categoria: "streaming",
    precio: "Gratis con anuncios / Desde ~US$ 8/mes",
    imagen: "https://www.google.com/s2/favicons?domain=crunchyroll.com&sz=128",
    descripcion: "Catálogo especializado en anime, simulcasts y manga.",
    url: "https://www.crunchyroll.com"
  }
];

let favoritos = JSON.parse(localStorage.getItem("misFavoritos")) || [];
let categoriaActual = "todas";
let textoBusqueda = "";

const grid = document.getElementById("grid-plataformas");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

function renderizarPlataformas() {
  grid.innerHTML = "";

  const filtradas = plataformas.filter(item => {
    const coincideTexto = item.nombre.toLowerCase().includes(textoBusqueda.toLowerCase());
    
    if (categoriaActual === "favoritos") {
      return coincideTexto && favoritos.includes(item.id);
    }
    if (categoriaActual === "todas") {
      return coincideTexto;
    }
    return coincideTexto && item.categoria === categoriaActual;
  });

  if (filtradas.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #e2e8f0; font-size: 1.1rem;">No se encontraron plataformas.</p>`;
    return;
  }

  filtradas.forEach(item => {
    const esFav = favoritos.includes(item.id);
    const etiquetaTexto = item.categoria === "ia" ? "IA" : "Streaming";

    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `
      <div>
        <div class="tarjeta-cabecera">
          <span class="etiqueta ${item.categoria}">${etiquetaTexto}</span>
          <button class="btn-fav ${esFav ? "es-favorito" : ""}" onclick="alternarFavorito('${item.id}')" title="Marcar favorito">
            ★
          </button>
        </div>

        <div class="identidad-plataforma">
          <img src="${item.imagen}" alt="Logo de ${item.nombre}" class="logo-plataforma" onerror="this.src='https://via.placeholder.com/52?text=${item.nombre[0]}'">
          <h2>${item.nombre}</h2>
        </div>

        <div class="precio-badge">${item.precio}</div>
        <p>${item.descripcion}</p>
      </div>
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn-ir">Abrir página ↗</a>
    `;
    grid.appendChild(tarjeta);
  });
}

function alternarFavorito(id) {
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(favId => favId !== id);
  } else {
    favoritos.push(id);
  }
  localStorage.setItem("misFavoritos", JSON.stringify(favoritos));
  renderizarPlataformas();
}

buscador.addEventListener("input", (e) => {
  textoBusqueda = e.target.value;
  renderizarPlataformas();
});

botonesFiltro.forEach(boton => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach(b => b.classList.remove("activo"));
    boton.classList.add("activo");
    categoriaActual = boton.dataset.categoria;
    renderizarPlataformas();
  });
});

renderizarPlataformas();
