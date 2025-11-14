const express = require('express');
const router = express.Router();
const Ocorrencia = require('../models/Ocorrencia'); // Importa o Modelo

// --- Rota para CRIAR ocorrência (POST) ---
// O caminho é '/', pois o prefixo '/ocorrencias' já estará no index.js
router.post('/', async (req, res) => {
  try {
    // 1. Pega os dados do corpo da requisição (JSON)
    const { tipo, local, descricao } = req.body;

    // 2. Cria uma nova ocorrência com base no Modelo
    const novaOcorrencia = new Ocorrencia({
      tipo,
      local,
      descricao
    });

    // 3. Salva no banco de dados
    const ocorrenciaSalva = await novaOcorrencia.save();

    // 4a. Responde com sucesso (201 = Criado)
    res.status(201).json(ocorrenciaSalva);

  } catch (err) {
    // 4b. Responde com erro (400 = Requisição Inválida)
    res.status(400).json({ message: err.message });
  }
});

// --- Rota para LISTAR TODAS (GET) ---
// O URL completo será: http://localhost:3000/ocorrencias/listar
router.get('/listar', async (req, res) => {
    try {
        // Usamos .find() sem argumentos para buscar todos
        const ocorrencias = await Ocorrencia.find();

        // Responde com a lista de ocorrencias
        res.status(200).json(ocorrencias);

    } catch (err) {
        // Se der erro no servidor/banco
        res.status(500).json({ message: err.message })
    }
});


// (Aqui você pode adicionar outras rotas no futuro, como GET)

// Exporta o roteador
module.exports = router;

