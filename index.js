// Isso lê o arquivo .env e coloca as variáveis em 'process.env'
// 1. Carregar o Dotenv (Tem que ser a primeira linha!)
require('dotenv').config();

// 2. Importar os pacotes
const express = require('express');
const mongoose = require('mongoose');

// 3. Inicializar o Express
const app = express();

// 4. IMPORTAR SUAS ROTAS (Com o caminho 'src' correto)
const ocorrenciaRoutes = require('./src/routes/Ocorrencia')

// Puxar as variáveis do .env
const port = process.env.PORT || 3001; // Usa a porta do .env ou 3001
const dbURI = process.env.MONGODB_URI;

// Middleware para o Express enteder JSON
app.use(express.json());

// --- CONEXÃO COM O MONGOOSE ---
mongoose.connect(dbURI)
    .then(() => {
        console.log('MongoDB conectado com sucesso!');
    })
    .catch((err) => {
        console.error('Erro ao conectar no MongoDB', err.message)
    });

// --- ROTA DE TESTE DO EXPRESS ---
app.get('/', (req, res) => {
    res.send('API rodando!')
});

// --- USAR AS ROTAS ---
// Diz ao Express: "Tudo que chegar em '/ocorencias', ..."
// "...mande para o 'ocorrenciaRoutes' gerenciar"
app.use('/ocorrencias', ocorrenciaRoutes);

// --- INICIAR O SERVIDOR EXPRESS ---
app.listen(port, () => {
    console.log(`Servidor escutando na porta http://localhost:${port}`)
});

