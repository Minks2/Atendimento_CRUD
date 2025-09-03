// src/repositories/RegistroAtendimentoRepository.js
const RegistroAtendimento = require('../models/RegistroAtendimento');

class RegistroAtendimentoRepository {
  async create(data) { return await new RegistroAtendimento(data).save(); }
  async findAll() { return await RegistroAtendimento.find().populate('ticket_id').populate('atendente_id'); }
  async findById(id) { return await RegistroAtendimento.findById(id).populate('ticket_id').populate('atendente_id'); }
  async findByTicketId(ticketId) { return await RegistroAtendimento.find({ ticket_id: ticketId }).populate('atendente_id'); }
  async updateById(id, data) { return await RegistroAtendimento.findByIdAndUpdate(id, data, { new: true }); }
  async deleteById(id) { return await RegistroAtendimento.findByIdAndDelete(id); }
}

module.exports = new RegistroAtendimentoRepository();