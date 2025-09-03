// src/controllers/TicketController.js
const Repo = require('../repositories/TicketRepository');

class TicketController {
  async create(req, res) {
    try {
      const ticket = await Repo.create(req.body);
      res.status(201).json(ticket);
    } catch (error) { res.status(500).json({ error: error.message }); }
  }

  async index(req, res) {
    try {
      const tickets = await Repo.findAll();
      res.status(200).json(tickets);
    } catch (error) { res.status(500).json({ error: error.message }); }
  }

  async show(req, res) {
    try {
      const ticket = await Repo.findById(req.params.id);
      if (!ticket) return res.status(404).json({ error: 'Ticket não encontrado' });
      res.status(200).json(ticket);
    } catch (error) { res.status(500).json({ error: error.message }); }
  }

  async update(req, res) {
    try {
      const ticket = await Repo.updateById(req.params.id, req.body);
      if (!ticket) return res.status(404).json({ error: 'Ticket não encontrado' });
      res.status(200).json(ticket);
    } catch (error) { res.status(500).json({ error: error.message }); }
  }

  async delete(req, res) {
    try {
      const ticket = await Repo.deleteById(req.params.id);
      if (!ticket) return res.status(404).json({ error: 'Ticket não encontrado' });
      res.status(204).send();
    } catch (error) { res.status(500).json({ error: error.message }); }
  }
}

module.exports = new TicketController();