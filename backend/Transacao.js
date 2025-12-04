const mongoose = require('mongoose');

// Define a estrutura do documento Transação no MongoDB
const TransacaoSchema = new mongoose.Schema({
    // Corresponde ao campo 'tipo' no seu frontend ('income' ou 'expense')
    tipo: {
        type: String,
        required: true,
        enum: ['income', 'expense']
    },
    descricao: {
        type: String,
        required: true,
        trim: true // Remove espaços em branco do início e fim
    },
    valor: {
        type: Number,
        required: true,
        min: 0.01 // Garante que o valor seja positivo
    },
    categoria: {
        type: String,
        required: true
    },
    // O campo 'data' é adicionado aqui, assim como no tipo DadosTransacao.
    // Usaremos a data de criação por padrão, se o frontend não enviar.
    data: {
        type: Date,
        required: true,
        default: Date.now
    }
}, {
    timestamps: true // Adiciona automaticamente 'createdAt' e 'updatedAt'
});

module.exports = mongoose.model('Transacao', TransacaoSchema);