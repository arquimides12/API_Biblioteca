const express = require('express');
const app = express();
require('dotenv').config();

app.use(express.json());
const autorRoutes = require('./route/autor');
const generoRoutes = require('./route/genero');
const port = 3000;
app.use("/autor", autorRoutes);
app.use("/genero", generoRoutes);

app.get("/", (req, res) => {
    res.json({ message: "API Biblioteca funcionando" });
});
app.listen(port, () => {
    console.log(`El servidor esta corriendo en el puerto ${port}`);
});
