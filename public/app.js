const API_URL = "/api/perros";

const tabla = document.querySelector("#tablaPerros tbody");
const form = document.querySelector("#formAgregar");

async function cargarPerros() {
  const res = await fetch(API_URL);
  const perros = await res.json();
  tabla.innerHTML = "";
  perros.forEach(p => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${p.nombre}</td>
      <td>${p.raza}</td>
      <td>${p.edad}</td>
      <td>
        <button onclick="eliminarPerro(${p.id})">Eliminar</button>
      </td>
    `;
    tabla.appendChild(fila);
  });
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const nombre = document.querySelector("#nombre").value;
  const raza = document.querySelector("#raza").value;
  const edad = parseInt(document.querySelector("#edad").value);
  
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, raza, edad })
  });
  
  form.reset();
  cargarPerros();
});

async function eliminarPerro(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  cargarPerros();
}

cargarPerros();
