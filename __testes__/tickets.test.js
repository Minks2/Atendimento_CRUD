const request = require('supertest');
const express = require('express');
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

// Importar as rotas que queremos testar
const ticketRoutes = require('../src/routes/TicketRoutes');

// Criar uma instância do app Express apenas para os testes
const app = express();
app.use(express.json());
app.use('/api', ticketRoutes);

let mongoServer;

// Antes de todos os testes, iniciar o banco em memória
beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);
});

// Depois de todos os testes, fechar a conexão e parar o banco
afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

// Limpar os dados antes de cada teste
beforeEach(async () => {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
        await collections[key].deleteMany({});
    }
});


describe('Testes das Rotas de Tickets', () => {

  it('Deve criar um novo ticket via POST /api/tickets', async () => {
    const response = await request(app)
      .post('/api/tickets')
      .send({
        identificador_pessoa: "pessoa_teste_01",
        titulo: "Problema no login",
        telefone: "11999998888"
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('_id');
    expect(response.body.titulo).toBe('Problema no login');
  });

  it('Deve listar todos os tickets via GET /api/tickets', async () => {
    // Primeiro, cria um ticket para garantir que a lista não está vazia
    await request(app)
      .post('/api/tickets')
      .send({
        identificador_pessoa: "pessoa_teste_02",
        titulo: "Impressora não funciona",
        telefone: "11777776666"
      });

    const response = await request(app).get('/api/tickets');

    expect(response.status).toBe(200);
    expect(response.body.length).toBe(1);
    expect(response.body[0].titulo).toBe('Impressora não funciona');
  });

  it('Deve retornar 404 ao tentar buscar um ticket que não existe', async () => {
    const nonExistentId = new mongoose.Types.ObjectId();
    const response = await request(app).get(`/api/tickets/${nonExistentId}`);
    
    expect(response.status).toBe(404);
  });

});