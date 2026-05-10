const express = require('express');
const cors = require('cors');
require('dotenv').config();

// 🔥 IMPORTANTE: conexión a base de datos
const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
const eventosRoutes = require('./routes/eventos.routes');
app.use('/api/eventos', eventosRoutes);

const usuariosRoutes = require('./routes/usuarios.routes');
app.use('/api/usuarios', usuariosRoutes);

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});