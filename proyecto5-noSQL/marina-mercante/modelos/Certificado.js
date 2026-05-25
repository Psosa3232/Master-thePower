const mongoose = require('mongoose');

const esquemaCertificado = new mongoose.Schema(
  {
    barco: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Barco',
      required: true
    },
    tipo: {
      type: String,
      enum: [
        'EquipoSeguridad', 'ConstruccionSeguridad', 'Radio', 'LineaCarga',
        'IOPP', 'DOC', 'SMC', 'ResponsabilidadCivil', 'AnexoIVMarpol', 'Otro'
      ],
      required: true
    },
    autoridadEmisora: { type: String, required: true },
    fechaEmision: { type: Date, required: true },
    fechaExpiracion: { type: Date, required: true },
    estado: {
      type: String,
      enum: ['valido', 'expirado', 'suspendido'],
      default: 'valido'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Certificado', esquemaCertificado);