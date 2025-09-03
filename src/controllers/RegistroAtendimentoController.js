// src/controllers/RegistroAtendimentoController.js
const Repo = require('../repositories/RegistroAtendimentoRepository');

class RegistroAtendimentoController {
    async create(req, res) {
        try {
            const registro = await Repo.create(req.body);
            res.status(201).json(registro);
        } catch (error) { res.status(500).json({ error: error.message }); }
    }

    async index(req, res) {
        try {
            const registros = await Repo.findAll();
            res.status(200).json(registros);
        } catch (error) { res.status(500).json({ error: error.message }); }
    }

    async show(req, res) {
        try {
            const registro = await Repo.findById(req.params.id);
            if (!registro) return res.status(404).json({ error: 'Registro não encontrado' });
            res.status(200).json(registro);
        } catch (error) { res.status(500).json({ error: error.message }); }
    }
    
    async showByTicket(req, res) {
        try {
            const registros = await Repo.findByTicketId(req.params.ticketId);
            res.status(200).json(registros);
        } catch (error) { res.status(500).json({ error: error.message }); }
    }

    async update(req, res) {
        try {
            const registro = await Repo.updateById(req.params.id, req.body);
            if (!registro) return res.status(404).json({ error: 'Registro não encontrado' });
            res.status(200).json(registro);
        } catch (error) { res.status(500).json({ error: error.message }); }
    }

    async delete(req, res) {
        try {
            const registro = await Repo.deleteById(req.params.id);
            if (!registro) return res.status(404).json({ error: 'Registro não encontrado' });
            res.status(204).send();
        } catch (error) { res.status(500).json({ error: error.message }); }
    }
}

module.exports = new RegistroAtendimentoController();