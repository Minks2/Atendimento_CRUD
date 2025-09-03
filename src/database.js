// src/database.js
require('dotenv').config();
const mongoose = require('mongoose');

function connectToDatabase() {
  mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }).then(() => {
    console.log("Conectado ao MongoDB com sucesso!");
  }).catch((err) => {
    console.error("Erro ao conectar ao MongoDB:", err);
  });
}

module.exports = connectToDatabase;