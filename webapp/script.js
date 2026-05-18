const universitiesES = [
  ["Universidad Complutense de Madrid", "Madrid", "España", "https://www.ucm.es"],
  ["Universitat de Barcelona", "Barcelona", "España", "https://www.ub.edu"],
  ["Universidad de Valencia", "Valencia", "España", "https://www.uv.es"],
  ["Universidad de Sevilla", "Sevilla", "España", "https://www.us.es"],
  ["Universidad de Granada", "Granada", "España", "https://www.ugr.es"],
];

const universitiesEU = [
  ["University of Oxford", "Oxford", "Reino Unido", "https://www.ox.ac.uk"],
  ["Sorbonne University", "Paris", "Francia", "https://www.sorbonne-universite.fr"],
  ["University of Amsterdam", "Amsterdam", "Países Bajos", "https://www.uva.nl"],
  ["University of Bologna", "Bologna", "Italia", "https://www.unibo.it"],
  ["LMU Munich", "Munich", "Alemania", "https://www.lmu.de"],
];

function renderList(data, target, query = "") {
  const q = query.trim().toLowerCase();
  const rows = data.filter((u) => u.join(" ").toLowerCase().includes(q));
  target.innerHTML = rows
    .map(
      ([name, city, country, url]) =>
        `<li><strong>${name}</strong><br>${city}, ${country}<br><a href="${url}" target="_blank" rel="noreferrer">Web oficial</a></li>`
    )
    .join("");
}

const esInput = document.getElementById("search-es");
const euInput = document.getElementById("search-eu");
const esResults = document.getElementById("results-es");
const euResults = document.getElementById("results-eu");

renderList(universitiesES, esResults);
renderList(universitiesEU, euResults);
esInput.addEventListener("input", (e) => renderList(universitiesES, esResults, e.target.value));
euInput.addEventListener("input", (e) => renderList(universitiesEU, euResults, e.target.value));

const form = document.getElementById("order-form");
const message = document.getElementById("form-message");
const tbody = document.querySelector("#orders-table tbody");
const key = "movemate_orders";

function loadOrders() {
  const orders = JSON.parse(localStorage.getItem(key) || "[]");
  tbody.innerHTML = orders
    .map(
      (o) => `<tr><td>${o.fecha}</td><td>${o.nombre}</td><td>${o.origen} → ${o.destino}</td><td>${o.servicio}</td><td>${o.email}<br>${o.telefono}</td></tr>`
    )
    .join("");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const orders = JSON.parse(localStorage.getItem(key) || "[]");
  orders.unshift(data);
  localStorage.setItem(key, JSON.stringify(orders));
  form.reset();
  message.textContent = "Solicitud guardada correctamente.";
  loadOrders();
});

loadOrders();
