const $ = id => document.getElementById(id);
const SOBRAN = ["y","con","de","del","la","el","al","a","un","una","o","u","en","tengo","quiero","hacer","algo","para","comer","cenar","receta","recetas"];
let momento = "todo";

// Quita tildes y plurales para que "Espárragos" y "esparrago" sean lo mismo
function palabras(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .split(/[^a-z]+/).filter(p => p && !SOBRAN.includes(p))
    .map(p => p.replace(/([nrld])es$/, "$1").replace(/s$/, ""))
    .map(p => p === "papa" ? "patata" : p);
}

function buscar(texto) {
  const pedidas = palabras(texto);
  const posibles = RECETAS.filter(r => momento === "todo" || r.momento.includes(momento));
  const puntuadas = posibles.map(r => {
    const tiene = palabras(r.nombre + " " + r.claves);
    return { r, n: pedidas.filter(p => tiene.includes(p)).length };
  });
  const exactas = puntuadas.filter(x => x.n === pedidas.length).map(x => x.r);
  const parecidas = puntuadas.filter(x => x.n > 0).sort((a, b) => b.n - a.n).map(x => x.r);
  return { exactas, parecidas };
}

// Foto: primero la tuya (carpeta fotos), si no, una de Wikimedia Commons
const guardadas = {};
function buscarFoto(r) {
  return guardadas[r.id] ||= new Promise(ok => {
    const propia = new Image();
    propia.onload = () => ok({ url: propia.src });
    propia.onerror = () => {
      const api = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=640&gsrsearch=" + encodeURIComponent("filetype:bitmap " + r.foto);
      fetch(api).then(x => x.json()).then(d => {
        const i = Object.values(d.query.pages)[0].imageinfo[0];
        ok({ url: i.thumburl, fuente: i.descriptionurl });
      }).catch(() => ok(null));
    };
    propia.src = "fotos/" + r.id + ".jpg";
  });
}

function ponerFoto(caja, r, credito) {
  buscarFoto(r).then(f => {
    if (!f) return;
    caja.style.backgroundImage = `url("${f.url}")`;
    caja.textContent = "";
    if (credito && f.fuente) credito.innerHTML = `<a href="${f.fuente}" target="_blank">Foto orientativa: autor y licencia</a>`;
  });
}

function abrir(r) {
  const d = $("ficha");
  d.innerHTML = `<div class="foto">🍽️</div><div class="dentro">
    <p class="credito"></p><h2>${r.nombre}</h2><p>⏱️ ${r.min} min · 4 raciones aprox.</p>
    <h3>Ingredientes</h3><ul>${r.ingredientes.map(i => `<li>${i}</li>`).join("")}</ul>
    <h3>Preparación</h3><ol>${r.pasos.map(p => `<li>${p}</li>`).join("")}</ol>
    <button onclick="ficha.close()">Cerrar</button></div>`;
  ponerFoto(d.querySelector(".foto"), r, d.querySelector(".credito"));
  d.showModal();
}

function pintar() {
  const texto = $("texto").value.trim();
  const { exactas, parecidas } = buscar(texto);
  const lista = exactas.length ? exactas : parecidas;
  $("lista").innerHTML = "";
  $("aviso").innerHTML = "";
  if (texto && !exactas.length) {
    const web = "https://www.google.com/search?q=" + encodeURIComponent("receta " + texto);
    $("aviso").innerHTML = (lista.length ? "No tengo una con todo eso. Estas se parecen. " : "No tengo ninguna todavía. ") +
      `<a href="${web}" target="_blank">Buscar en internet</a>`;
  }
  lista.forEach(r => {
    const b = document.createElement("button");
    b.className = "tarjeta";
    b.innerHTML = `<div class="foto">🍽️</div><h3>${r.nombre}</h3><p>⏱️ ${r.min} min</p>`;
    b.onclick = () => abrir(r);
    $("lista").appendChild(b);
    ponerFoto(b.querySelector(".foto"), r);
  });
}

$("buscador").onsubmit = e => { e.preventDefault(); pintar(); };
document.querySelectorAll(".filtro").forEach(b => b.onclick = () => {
  momento = b.dataset.m;
  document.querySelectorAll(".filtro").forEach(x => x.classList.toggle("activo", x === b));
  pintar();
});
pintar();
