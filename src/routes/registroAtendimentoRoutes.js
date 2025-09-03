// src/routes/registroAtendimentoRoutes.js
const { Router } = require('express');
const RegistroController = require('../controllers/RegistroAtendimentoController');
const routes = Router();

routes.post('/registros', RegistroController.create);
routes.get('/registros', RegistroController.index);
routes.get('/registros/:id', RegistroController.show);
routes.get('/tickets/:ticketId/registros', RegistroController.showByTicket); // Rota especial
routes.put('/registros/:id', RegistroController.update);
routes.delete('/registros/:id', RegistroController.delete);

module.exports = routes;