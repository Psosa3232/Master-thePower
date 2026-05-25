const mongoose = require('mongoose');

const esquemaBarco = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    matricula: { type: String, required: true, unique: true },
    numeroIMO: { type: String, required: true, unique: true },
    distintivoLlamada: String,
    tipo: {
      type: String,
      enum: ['mercante', 'pesquero', 'recreo', 'pasaje', 'otro'],
      required: true
    },
    arqueoBruto: { type: Number, required: true },
    esloraTotal: Number,
    anioConstruccion: Number,
    armador: String,
    puertoRegistro: { type: String, required: true },
    estado: {
      type: String,
      enum: ['activo', 'inactivo', 'baja'],
      default: 'activo'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Barco', esquemaBarco);