const universitiesES = [["Universidad Complutense de Madrid","Madrid","España","https://www.ucm.es"],["Universitat de Barcelona","Barcelona","España","https://www.ub.edu"],["Universidad de Valencia","Valencia","España","https://www.uv.es"],["Universidad de Sevilla","Sevilla","España","https://www.us.es"],["Universidad de Granada","Granada","España","https://www.ugr.es"],["Universidad de Salamanca","Salamanca","España","https://www.usal.es"]];
const universitiesEU = [["University of Oxford","Oxford","Reino Unido","https://www.ox.ac.uk"],["Sorbonne University","Paris","Francia","https://www.sorbonne-universite.fr"],["University of Amsterdam","Amsterdam","Países Bajos","https://www.uva.nl"],["University of Bologna","Bologna","Italia","https://www.unibo.it"],["LMU Munich","Munich","Alemania","https://www.lmu.de"],["KU Leuven","Leuven","Bélgica","https://www.kuleuven.be"]];
const regions = { es: universitiesES, eu: universitiesEU };
let currentTab = "es";
const tabs = document.querySelectorAll(".tab");
const searchText = document.getElementById("search-text");
const countryFilter = document.getElementById("country-filter");
const results = document.getElementById("results");
const resultsCount = document.getElementById("results-count");

function populateCountries() {
  const countries = [...new Set(regions[currentTab].map(([, , c]) => c))].sort();
  countryFilter.innerHTML = '<option value="">Todos los países</option>' + countries.map((c) => `<option>${c}</option>`).join("");
}
function renderList() {
  const q = searchText.value.trim().toLowerCase();
  const country = countryFilter.value;
  const rows = regions[currentTab].filter(([n, city, c]) => `${n} ${city} ${c}`.toLowerCase().includes(q) && (!country || c === country));
  results.innerHTML = rows.map(([n, city, c, u]) => `<li><strong>${n}</strong><br>${city}, ${c}<br><a href="${u}" target="_blank" rel="noreferrer">Web oficial</a></li>`).join("");
  resultsCount.textContent = `${rows.length} resultados`;
}
tabs.forEach((t) => t.addEventListener("click", () => {
  tabs.forEach((x) => x.classList.remove("active"));
  t.classList.add("active");
  currentTab = t.dataset.tab;
  searchText.value = "";
  populateCountries();
  renderList();
}));
searchText.addEventListener("input", renderList);
countryFilter.addEventListener("change", renderList);
populateCountries(); renderList();

const prices = { "Mudanza estudiante": 120, "Mudanza completa": 240, "Guardamuebles": 90, "Embalaje + Mudanza": 185 };
const volumes = { pequeno: 0, medio: 80, grande: 160 };
const form = document.getElementById("order-form");
const estimator = document.getElementById("estimator");
const message = document.getElementById("form-message");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const estimate = (prices[data.servicio] || 120) + (volumes[data.volumen] || 0);
  estimator.textContent = `Estimación orientativa: ${estimate} €`;
  message.textContent = `Perfecto ${data.nombre}, hemos guardado tu solicitud.`;
  form.reset();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("show"); });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
