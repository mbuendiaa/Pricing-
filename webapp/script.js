const universitiesES = [
  ["Universidad Complutense de Madrid", "Madrid", "España", "https://www.ucm.es"],
  ["Universitat de Barcelona", "Barcelona", "España", "https://www.ub.edu"],
  ["Universidad de Valencia", "Valencia", "España", "https://www.uv.es"],
  ["Universidad de Sevilla", "Sevilla", "España", "https://www.us.es"],
  ["Universidad de Granada", "Granada", "España", "https://www.ugr.es"],
  ["Universidad de Salamanca", "Salamanca", "España", "https://www.usal.es"],
  ["Universidad del País Vasco", "Bilbao", "España", "https://www.ehu.eus"],
];

const universitiesEU = [
  ["University of Oxford", "Oxford", "Reino Unido", "https://www.ox.ac.uk"],
  ["Sorbonne University", "Paris", "Francia", "https://www.sorbonne-universite.fr"],
  ["University of Amsterdam", "Amsterdam", "Países Bajos", "https://www.uva.nl"],
  ["University of Bologna", "Bologna", "Italia", "https://www.unibo.it"],
  ["LMU Munich", "Munich", "Alemania", "https://www.lmu.de"],
  ["KU Leuven", "Leuven", "Bélgica", "https://www.kuleuven.be"],
  ["University of Porto", "Porto", "Portugal", "https://www.up.pt"],
];

const regions = { es: universitiesES, eu: universitiesEU };
let currentTab = "es";

const tabs = document.querySelectorAll(".tab");
const searchText = document.getElementById("search-text");
const countryFilter = document.getElementById("country-filter");
const results = document.getElementById("results");
const resultsCount = document.getElementById("results-count");

function populateCountries() {
  const countries = [...new Set(regions[currentTab].map(([, , country]) => country))].sort();
  countryFilter.innerHTML = '<option value="">Todos los países</option>' + countries.map((c) => `<option>${c}</option>`).join("");
}

function renderList() {
  const text = searchText.value.trim().toLowerCase();
  const country = countryFilter.value;
  const rows = regions[currentTab].filter(([name, city, rowCountry]) => {
    const matchesText = `${name} ${city} ${rowCountry}`.toLowerCase().includes(text);
    const matchesCountry = !country || country === rowCountry;
    return matchesText && matchesCountry;
  });

  results.innerHTML = rows.map(([name, city, rowCountry, url]) => `
      <li>
        <strong>${name}</strong><br>
        ${city}, ${rowCountry}<br>
        <a href="${url}" target="_blank" rel="noreferrer">Ver web oficial</a>
      </li>`).join("");

  resultsCount.textContent = `${rows.length} universidad(es) encontrada(s)`;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((btn) => btn.classList.remove("active"));
    tab.classList.add("active");
    currentTab = tab.dataset.tab;
    searchText.value = "";
    populateCountries();
    renderList();
  });
});

searchText.addEventListener("input", renderList);
countryFilter.addEventListener("change", renderList);

populateCountries();
renderList();

const pricingByService = {
  "Mudanza estudiante": 120,
  "Mudanza completa": 220,
  "Guardamuebles": 90,
  "Embalaje + Mudanza": 180,
};

const pricingByVolume = { pequeno: 0, medio: 70, grande: 150 };

function estimatePrice(service, volume) {
  const base = pricingByService[service] || 100;
  const volumeFee = pricingByVolume[volume] || 0;
  return base + volumeFee;
}

const form = document.getElementById("order-form");
const message = document.getElementById("form-message");
const tableBody = document.querySelector("#orders-table tbody");
const estimator = document.getElementById("estimator");
const storageKey = "movemate_orders";

function loadOrders() {
  const orders = JSON.parse(localStorage.getItem(storageKey) || "[]");
  tableBody.innerHTML = orders.map((o) => `
    <tr>
      <td>${o.fecha}</td>
      <td>${o.nombre}<br><small>${o.email}</small></td>
      <td>${o.origen} → ${o.destino}</td>
      <td>${o.servicio}<br><small>${o.volumen}</small></td>
      <td><span class="status">${o.estado}</span></td>
      <td>${o.estimacion} €</td>
    </tr>`).join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const estimacion = estimatePrice(data.servicio, data.volumen);
  const order = { ...data, estimacion, estado: "Nuevo" };

  const orders = JSON.parse(localStorage.getItem(storageKey) || "[]");
  orders.unshift(order);
  localStorage.setItem(storageKey, JSON.stringify(orders));

  estimator.textContent = `Estimación orientativa: ${estimacion} € (precio final según distancia y volumen real).`;
  message.textContent = "Solicitud guardada correctamente. Te contactaremos pronto.";

  form.reset();
  loadOrders();
});

loadOrders();
