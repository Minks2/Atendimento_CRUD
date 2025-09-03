// src/models/Ticket.js
const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  identificador_pessoa: { type: String, required: true },
  titulo: { type: String, required: true },
  telefone: { type: String, required: true },
  status: { type: String, default: 'Aberto' },
}, { timestamps: true });

const Ticket = mongoose.model('Ticket', ticketSchema);

module.exports = Ticket;