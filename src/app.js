// src/app.js
const express = require('express');
const connectToDatabase = require('./database');

// Importa todas as rotas
const ticketRoutes = require('./routes/TicketRoutes');
const atendenteRoutes = require('./routes/atendenteRoutes');
const registroRoutes = require('./routes/registroAtendimentoRoutes');

connectToDatabase();
const app = express();
const port = 3000;

app.use(express.json());

// Utiliza as rotas importadas
app.use('/api', ticketRoutes);
app.use('/api', atendenteRoutes);
app.use('/api', registroRoutes);

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});