const mongoose = require('mongoose');
const Barco = require('../modelos/Barco');
const Certificado = require('../modelos/Certificado');
const Inspeccion = require('../modelos/Inspeccion');

const barcos = [
  {
    nombre: 'Bahía de Cádiz',
    matricula: '7ª CA-1-1-20',
    numeroIMO: 'IMO1234567',
    distintivoLlamada: 'EABC',
    tipo: 'mercante',
    arqueoBruto: 15000,
    esloraTotal: 145,
    anioConstruccion: 2010,
    armador: 'Naviera Gaditana, S.A.',
    puertoRegistro: 'Cádiz'
  },
  {
    nombre: 'Nueva Alborada',
    matricula: '3ª BI-2-5-18',
    numeroIMO: 'IMO9876543',
    distintivoLlamada: 'EBXY',
    tipo: 'pesquero',
    arqueoBruto: 450,
    esloraTotal: 38,
    anioConstruccion: 2005,
    armador: 'Pesqueras del Cantábrico, S.L.',
    puertoRegistro: 'Bilbao'
  },
  {
    nombre: 'Mediterráneo Spirit',
    matricula: '8ª PM-4-3-22',
    numeroIMO: 'IMO5551234',
    distintivoLlamada: 'ECLM',
    tipo: 'recreo',
    arqueoBruto: 50,
    esloraTotal: 24,
    anioConstruccion: 2022,
    armador: 'Particular',
    puertoRegistro: 'Palma de Mallorca'
  }
];

mongoose.connect('mongodb://localhost:27017/marina-mercante')
  .then(async () => {
    // Limpiar colecciones anteriores
    await Barco.collection.drop().catch(() => {});
    await Certificado.collection.drop().catch(() => {});
    await Inspeccion.collection.drop().catch(() => {});

    const barcosInsertados = await Barco.insertMany(barcos);

    for (const barco of barcosInsertados) {
      const fechaBase = new Date('2025-05-23');
      const certificados = [
        {
          barco: barco._id,
          tipo: 'EquipoSeguridad',
          autoridadEmisora: `Capitán Marítimo de ${barco.puertoRegistro}`,
          fechaEmision: fechaBase,
          fechaExpiracion: new Date(fechaBase.getTime() + 365*24*60*60*1000)
        },
        {
          barco: barco._id,
          tipo: 'Radio',
          autoridadEmisora: `Capitán Marítimo de ${barco.puertoRegistro}`,
          fechaEmision: fechaBase,
          fechaExpiracion: new Date(fechaBase.getTime() + 365*24*60*60*1000)
        }
      ];

      // Al pesquero le añadimos un certificado vencido
      if (barco.nombre === 'Nueva Alborada') {
        certificados.push({
          barco: barco._id,
          tipo: 'LineaCarga',
          autoridadEmisora: 'Capitán Marítimo de Bilbao',
          fechaEmision: new Date('2024-01-01'),
          fechaExpiracion: new Date('2025-01-01'),
          estado: 'expirado'
        });
      }

      await Certificado.insertMany(certificados);
    }

    // Inserciones de ejemplo
    await Inspeccion.insertMany([
      {
        barco: barcosInsertados[0]._id,
        tipo: 'ITB',
        fecha: new Date('2025-01-15'),
        inspector: 'Juan Pérez',
        resultado: 'favorable'
      },
      {
        barco: barcosInsertados[1]._id,
        tipo: 'ITB',
        fecha: new Date('2025-02-10'),
        inspector: 'María López',
        resultado: 'deficiencias',
        observaciones: 'Aros salvavidas deteriorados'
      },
      {
        barco: barcosInsertados[2]._id,
        tipo: 'ITB',
        fecha: new Date('2024-11-20'),
        inspector: 'Carlos Ruiz',
        resultado: 'favorable'
      }
    ]);

    console.log('Base de datos poblada correctamente.');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error(err);
    mongoose.disconnect();
  });