const express = require('express');
const router = express.Router();
const pool = require("../database/database");

// Obtener todos los libros
router.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM libro");
        res.json(result.rows);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ mensaje: "Error al consultar libros" });
    }
});

// Obtener libro por ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query("SELECT * FROM libro WHERE id = $1", [id]);
        res.json(result.rows[0]);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ mensaje: "Error al consultar libro por ID" });
    }
});

// Registrar un libro
router.post("/", async (req, res) => {
    try {
        const { titulo, editorial, id_autor, id_genero } = req.body;

        const result = await pool.query(
            `INSERT INTO libro (titulo, editorial, id_autor, id_genero)
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [titulo, editorial, id_autor, id_genero]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ mensaje: "Error al registrar libro" });
    }
});

// Actualizar libro
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, editorial, id_autor, id_genero } = req.body;

        const result = await pool.query(
            `UPDATE libro 
             SET titulo=$1, editorial=$2, id_autor=$3, id_genero=$4 
             WHERE id=$5 
             RETURNING *`,
            [titulo, editorial, id_autor, id_genero, id]
        );

        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ mensaje: "Error al actualizar libro" });
    }
});

// Eliminar libro
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query("DELETE FROM libro WHERE id=$1", [id]);

        res.status(200).json({ mensaje: "Libro eliminado correctamente" });

    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ mensaje: "Error al eliminar libro" });
    }
});

module.exports = router;
