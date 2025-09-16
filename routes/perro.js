const express = require("express");
const router = express.Router();

let perro = [];
let nextId = 1;

// Obtener todos los perros
router.get("/", (req, res) => {
  res.json(perro);
});

// Agregar perro
router.post("/", (req, res) => {
  const { nombre, raza, edad } = req.body;
  const nuevoPerro = { id: nextId++, nombre, raza, edad };
  perro.push(nuevoPerro);
  res.json(nuevoPerro);
});

// Editar perro
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, raza, edad } = req.body;
  const index = perro.findIndex(p => p.id === id);
  if (index !== -1) {
    perro[index] = { id, nombre, raza, edad };
    res.json(perros[index]);
  } else {
    res.status(404).json({ error: "Perro no encontrado" });
  }
});

// Eliminar perro
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  perro = perro.filter(p => p.id !== id);
  res.json({ message: "Perro eliminado" });
});

module.exports = router;
