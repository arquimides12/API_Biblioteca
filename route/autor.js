const express = require('express');
const router = express.Router();
const pool = require("../database/database");

// Obtener todos
router.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM autor");
        res.json(result.rows);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "mensaje": "Error al consultar" });
    }
});

// Obtener por ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query("SELECT * FROM autor WHERE id = $1", [id]);
        res.json(result.rows[0]);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "mensaje": "Error al consultar por ID" });
    }
});

// Registrar
router.post("/", async (req, res) => {
    try {
        const { nombre, nacionalidad } = req.body;
        const result = await pool.query(
            "INSERT INTO autor (nombre, nacionalidad) VALUES ($1, $2) RETURNING *",
            [nombre, nacionalidad]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "mensaje": "Error al registrar" });
    }
});

// Actualizar
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, nacionalidad } = req.body;
        const result = await pool.query(
            "UPDATE autor SET nombre=$1, nacionalidad=$2 WHERE id=$3 RETURNING *",
            [nombre, nacionalidad, id]
        );
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "mensaje": "Error al actualizar" });
    }
});

// Eliminar
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM autor WHERE id=$1", [id]);
        res.status(200).json({ "mensaje": "Eliminado correctamente" });
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "mensaje": "Error al eliminar" });
    }
});

module.exports = router;
