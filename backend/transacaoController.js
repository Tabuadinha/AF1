const Transacao = require('./Transacao');

// --- Funções de Comando CRUD ---

// 1. OBTEM TODAS AS TRANSAÇÕES (READ - Listar)
exports.obterTransacoes = async (req, res) => {
    try {
        // Busca todas as transações, ordenadas pela data mais recente
        const transacoes = await Transacao.find().sort({ data: -1 });
        res.status(200).json(transacoes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. CADASTRA NOVA TRANSAÇÃO (CREATE - Cadastrar)
exports.cadastrarTransacao = async (req, res) => {
    try {
        const { tipo, descricao, valor, categoria, data } = req.body;

        // Se o frontend não enviar a data, usa a data atual
        const dataTransacao = data || new Date(); 
        
        const novaTransacao = new Transacao({
            tipo,
            descricao,
            valor,
            categoria,
            data: dataTransacao // Usa a data fornecida ou a atual
        });

        const transacaoSalva = await novaTransacao.save();
        // Retorna o status 201 (Created) e o objeto salvo
        res.status(201).json(transacaoSalva);
    } catch (error) {
        // O erro 400 indica Bad Request (ex: campo obrigatório faltando)
        res.status(400).json({ error: 'Dados inválidos ou incompletos: ' + error.message });
    }
};

// 3. EXCLUIR TRANSAÇÃO (DELETE - Excluir)
exports.excluirTransacao = async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await Transacao.findByIdAndDelete(id);

        if (!resultado) {
            return res.status(404).json({ error: 'Transação não encontrada.' });
        }
        // Retorna status 204 (No Content) para indicar sucesso na exclusão
        res.status(204).send(); 
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 4. ATUALIZAR TRANSAÇÃO (UPDATE - Atualizar)
exports.atualizarTransacao = async (req, res) => {
    try {
        const { id } = req.params;
        const dadosAtualizados = req.body;
        
        // { new: true } retorna o documento atualizado
        const transacaoAtualizada = await Transacao.findByIdAndUpdate(
            id, 
            dadosAtualizados, 
            { new: true, runValidators: true } // runValidators garante que as regras do Schema sejam aplicadas
        );

        if (!transacaoAtualizada) {
            return res.status(404).json({ error: 'Transação não encontrada.' });
        }
        res.status(200).json(transacaoAtualizada);
    } catch (error) {
        res.status(400).json({ error: 'Falha na atualização: ' + error.message });
    }
};