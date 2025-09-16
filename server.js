const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let perros = [
  { nombre: "Firulais", raza: "Labrador", edad: 3 },
  { nombre: "Max", raza: "Pastor Alemán", edad: 5 }
];

// GET - lista de perros
app.get("/perros", (req, res) => res.json(perros));

// POST - agregar perro
app.post("/perros", (req, res) => {
  perros.push(req.body);
  res.json({ mensaje: "Perro agregado" });
});

// DELETE - eliminar perro
app.delete("/perros/:id", (req, res) => {
  const { id } = req.params;
  perros.splice(id, 1);
  res.json({ mensaje: "Perro eliminado" });
});

// PUT - actualizar perro
app.put("/perros/:id", (req, res) => {
  const { id } = req.params;
  perros[id] = req.body;
  res.json({ mensaje: "Perro actualizado" });
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
