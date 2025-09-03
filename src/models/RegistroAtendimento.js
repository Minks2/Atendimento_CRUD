// src/models/RegistroAtendimento.js
const mongoose = require('mongoose');

const registroAtendimentoSchema = new mongoose.Schema({
  ticket_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true },
  atendente_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Atendente', required: true },
  historico_conversa: { type: String, required: true },
  motivo_atendimento: { type: String, required: true },
}, { timestamps: true });

const RegistroAtendimento = mongoose.model('RegistroAtendimento', registroAtendimentoSchema);

module.exports = RegistroAtendimento;