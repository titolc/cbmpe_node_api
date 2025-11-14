// Models/Ocorrencia.js

const mongoose = require('mongoose');

// 1. Define o Schema (o molde)
const ocorrenciaSchema = new mongoose.Schema({
    tipo: String,
    local: String,
    descricao: String,
    data: {
        type: Date,
        default: Date.now // Põe a data atual por padão
    }
});

// Exporta o modelo (baseado no molde) para ser usado em outros arquivos
module.exports = mongoose.model('Ocorrencia', ocorrenciaSchema);
