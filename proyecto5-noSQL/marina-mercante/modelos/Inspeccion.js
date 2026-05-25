const mongoose = require('mongoose');

const esquemaInspeccion = new mongoose.Schema(
  {
    barco: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Barco',
      required: true
    },
    tipo: {
      type: String,
      enum: ['ITB', 'Extraordinaria', 'ControlEstadoRector', 'EstadoBandera'],
      required: true
    },
    fecha: { type: Date, required: true },
    inspector: { type: String, required: true },
    resultado: {
      type: String,
      enum: ['favorable', 'deficiencias', 'detenido'],
      required: true
    },
    observaciones: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inspeccion', esquemaInspeccion);