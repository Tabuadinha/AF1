const express = require('express');
const router = express.Router();
const transacaoController = require('./transacaoController');

// Define as rotas que o frontend Angular espera

// Rota para GET (Listar todas) e POST (Criar nova)
router.route('/')
    .get(transacaoController.obterTransacoes)
    .post(transacaoController.cadastrarTransacao);

// Rotas para PUT/PATCH (Atualizar por ID) e DELETE (Excluir por ID)
router.route('/:id')
    .patch(transacaoController.atualizarTransacao)
    .delete(transacaoController.excluirTransacao);

module.exports = router;