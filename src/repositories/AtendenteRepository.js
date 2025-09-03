// src/repositories/AtendenteRepository.js
const Atendente = require('../models/Atendente');

class AtendenteRepository {
  async create(data) { return await new Atendente(data).save(); }
  async findAll() { return await Atendente.find(); }
  async findById(id) { return await Atendente.findById(id); }
  async updateById(id, data) { return await Atendente.findByIdAndUpdate(id, data, { new: true }); }
  async deleteById(id) { return await Atendente.findByIdAndDelete(id); }
}

module.exports = new AtendenteRepository();