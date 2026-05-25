const express = require('express');
const enrutador = express.Router();
const Inspeccion = require('../modelos/Inspeccion');

// GET inspecciones de un barco
enrutador.get('/barco/:barcoId', async (req, res) => {
  try {
    const inspecciones = await Inspeccion.find({ barco: req.params.barcoId }).populate('barco');
    res.status(200).json(inspecciones);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET inspecciones con deficiencias o detenido
enrutador.get('/deficiencias', async (req, res) => {
  try {
    const inspecciones = await Inspeccion.find({
      resultado: { $in: ['deficiencias', 'detenido'] }
    }).populate('barco');
    res.status(200).json(inspecciones);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET una inspección por ID
enrutador.get('/:id', async (req, res) => {
  try {
    const inspeccion = await Inspeccion.findById(req.params.id).populate('barco');
    if (!inspeccion) return res.status(404).json({ mensaje: 'Inspección no encontrada' });
    res.status(200).json(inspeccion);
  } catch (err) {
    res.status(500).json(err);
  }
});

// POST crear inspección
enrutador.post('/', async (req, res) => {
  try {
    const nuevaInspeccion = new Inspeccion(req.body);
    const guardado = await nuevaInspeccion.save();
    res.status(201).json(guardado);
  } catch (err) {
    res.status(500).json(err);
  }
});

// PUT actualizar inspección
enrutador.put('/:id', async (req, res) => {
  try {
    const actualizado = await Inspeccion.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!actualizado) return res.status(404).json({ mensaje: 'Inspección no encontrada' });
    res.status(200).json(actualizado);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE inspección
enrutador.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Inspeccion.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ mensaje: 'Inspección no encontrada' });
    res.status(200).json({ mensaje: 'Inspección eliminada' });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = enrutador;