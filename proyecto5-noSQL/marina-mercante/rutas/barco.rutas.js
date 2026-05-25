const express = require('express');
const enrutador = express.Router();
const Barco = require('../modelos/Barco');
const Certificado = require('../modelos/Certificado');
const Inspeccion = require('../modelos/Inspeccion');

// GET todos los barcos
enrutador.get('/', async (req, res) => {
  try {
    const barcos = await Barco.find();
    res.status(200).json(barcos);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET barco por ID
enrutador.get('/:id', async (req, res) => {
  try {
    const barco = await Barco.findById(req.params.id);
    if (!barco) return res.status(404).json({ mensaje: 'Barco no encontrado' });
    res.status(200).json(barco);
  } catch (err) {
    res.status(500).json(err);
  }
});

// POST crear barco
enrutador.post('/', async (req, res) => {
  try {
    const nuevoBarco = new Barco(req.body);
    const guardado = await nuevoBarco.save();
    res.status(201).json(guardado);
  } catch (err) {
    res.status(500).json(err);
  }
});

// PUT actualizar barco
enrutador.put('/:id', async (req, res) => {
  try {
    const actualizado = await Barco.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!actualizado) return res.status(404).json({ mensaje: 'Barco no encontrado' });
    res.status(200).json(actualizado);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE barco (y sus certificados e inspecciones asociados)
enrutador.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Barco.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ mensaje: 'Barco no encontrado' });
    await Certificado.deleteMany({ barco: req.params.id });
    await Inspeccion.deleteMany({ barco: req.params.id });
    res.status(200).json({ mensaje: 'Barco, certificados e inspecciones eliminados' });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = enrutador;