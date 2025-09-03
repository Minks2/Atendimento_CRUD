// src/repositories/TicketRepository.js
const Ticket = require('../models/Ticket');

class TicketRepository {
  async create(data) { return await new Ticket(data).save(); }
  async findAll() { return await Ticket.find(); }
  async findById(id) { return await Ticket.findById(id); }
  async updateById(id, data) { return await Ticket.findByIdAndUpdate(id, data, { new: true }); }
  async deleteById(id) { return await Ticket.findByIdAndDelete(id); }
}

module.exports = new TicketRepository();