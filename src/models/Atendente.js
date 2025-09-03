// src/models/Atendente.js
const mongoose = require('mongoose');

const atendenteSchema = new mongoose.Schema({
  identificador_pessoa: { type: String, required: true, unique: true },
  nome_atendente: { type: String, required: true },
  identificador_departamento: { type: String, required: true },
  identificador_setor: { type: String, required: true },
  ativo: { type: Boolean, default: true },
}, { timestamps: true });

const Atendente = mongoose.model('Atendente', atendenteSchema);

module.exports = Atendente;