const express = require('express');
const enrutador = express.Router();
const Certificado = require('../modelos/Certificado');

// GET certificados de un barco
enrutador.get('/barco/:barcoId', async (req, res) => {
  try {
    const certificados = await Certificado.find({ barco: req.params.barcoId }).populate('barco');
    res.status(200).json(certificados);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET certificados que vencen en los próximos N días (por defecto 30)
enrutador.get('/proximos-vencer', async (req, res) => {
  try {
    const dias = parseInt(req.query.dias) || 30;
    const fechaLimite = new Date(Date.now() + dias * 24 * 60 * 60 * 1000);
    const proximos = await Certificado.find({
      fechaExpiracion: { $lte: fechaLimite },
      estado: { $ne: 'expirado' }
    }).populate('barco');
    res.status(200).json(proximos);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET un certificado por ID
enrutador.get('/:id', async (req, res) => {
  try {
    const certificado = await Certificado.findById(req.params.id).populate('barco');
    if (!certificado) return res.status(404).json({ mensaje: 'Certificado no encontrado' });
    res.status(200).json(certificado);
  } catch (err) {
    res.status(500).json(err);
  }
});

// POST crear certificado
enrutador.post('/', async (req, res) => {
  try {
    const nuevoCert = new Certificado(req.body);
    const guardado = await nuevoCert.save();
    res.status(201).json(guardado);
  } catch (err) {
    res.status(500).json(err);
  }
});

// PUT actualizar certificado
enrutador.put('/:id', async (req, res) => {
  try {
    const actualizado = await Certificado.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!actualizado) return res.status(404).json({ mensaje: 'Certificado no encontrado' });
    res.status(200).json(actualizado);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE certificado
enrutador.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Certificado.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ mensaje: 'Certificado no encontrado' });
    res.status(200).json({ mensaje: 'Certificado eliminado' });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = enrutador;