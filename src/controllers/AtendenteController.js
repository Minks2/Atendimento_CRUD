// src/controllers/AtendenteController.js
const Repo = require('../repositories/AtendenteRepository');

class AtendenteController {
  async create(req, res) {
    try {
      const atendente = await Repo.create(req.body);
      res.status(201).json(atendente);
    } catch (error) { res.status(500).json({ error: error.message }); }
  }

  async index(req, res) {
    try {
      const atendentes = await Repo.findAll();
      res.status(200).json(atendentes);
    } catch (error) { res.status(500).json({ error: error.message }); }
  }

  async show(req, res) {
    try {
      const atendente = await Repo.findById(req.params.id);
      if (!atendente) return res.status(404).json({ error: 'Atendente não encontrado' });
      res.status(200).json(atendente);
    } catch (error) { res.status(500).json({ error: error.message }); }
  }

  async update(req, res) {
    try {
      const atendente = await Repo.updateById(req.params.id, req.body);
      if (!atendente) return res.status(404).json({ error: 'Atendente não encontrado' });
      res.status(200).json(atendente);
    } catch (error) { res.status(500).json({ error: error.message }); }
  }

  async delete(req, res) {
    try {
      const atendente = await Repo.deleteById(req.params.id);
      if (!atendente) return res.status(404).json({ error: 'Atendente não encontrado' });
      res.status(204).send();
    } catch (error) { res.status(500).json({ error: error.message }); }
  }
}

module.exports = new AtendenteController();