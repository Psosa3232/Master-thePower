const express = require('express');
const { conectar } = require('./utilidades/baseDatos');
const rutasBarcos = require('./rutas/barco.rutas');
const rutasCertificados = require('./rutas/certificado.rutas');
const rutasInspecciones = require('./rutas/inspeccion.rutas');

conectar();

const app = express();
const PUERTO = 3000;

app.use(express.json());

app.use('/barcos', rutasBarcos);
app.use('/certificados', rutasCertificados);
app.use('/inspecciones', rutasInspecciones);

app.listen(PUERTO, () => {
  console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
});