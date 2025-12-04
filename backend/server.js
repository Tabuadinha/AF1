const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors'); // Para permitir requisições do Angular (frontend)
const transacaoRoutes = require('./transacaoRoutes');

// Carrega variáveis do arquivo .env
dotenv.config();

const app = express();

// --- Middleware ---
app.use(cors()); // Habilita o CORS para o Angular acessar a API
app.use(express.json()); // Permite que o Express leia JSON do corpo das requisições (POST/PATCH)

// --- Conexão com o MongoDB ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado ao MongoDB com sucesso!'))
    .catch(err => {
        console.error('Erro de conexão com o MongoDB:', err);
        process.exit(1); // Encerra o processo se a conexão falhar
    });

// --- Rotas da Aplicação ---
// Todas as rotas de transação começarão com /api/transactions, conforme esperado pelo seu Angular Service
app.use('/api/transactions', transacaoRoutes);

// Rota de teste
app.get('/', (req, res) => {
    res.send('API de Gerenciamento Financeiro rodando!');
});

// --- Inicialização do Servidor ---
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});