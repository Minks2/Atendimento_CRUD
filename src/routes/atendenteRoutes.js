// src/routes/atendenteRoutes.js
const { Router } = require('express');
const AtendenteController = require('../controllers/AtendenteController');
const routes = Router();

routes.post('/atendentes', AtendenteController.create);
routes.get('/atendentes', AtendenteController.index);
routes.get('/atendentes/:id', AtendenteController.show);
routes.put('/atendentes/:id', AtendenteController.update);
routes.delete('/atendentes/:id', AtendenteController.delete);

module.exports = routes;