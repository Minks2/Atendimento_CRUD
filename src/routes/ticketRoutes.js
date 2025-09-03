// src/routes/ticketRoutes.js
const { Router } = require('express');
const TicketController = require('../controllers/TicketController');
const routes = Router();

routes.post('/tickets', TicketController.create);
routes.get('/tickets', TicketController.index);
routes.get('/tickets/:id', TicketController.show);
routes.put('/tickets/:id', TicketController.update);
routes.delete('/tickets/:id', TicketController.delete);

module.exports = routes;