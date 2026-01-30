require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDatabase } = require('./database');

// Importar rotas
const authRoutes = require('./routes/authRoutes');
const progressRoutes = require('./routes/progressRoutes');
const tasksRoutes = require('./routes/tasksRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/tasks', tasksRoutes);

// Rota de teste
app.get('/', (req, res) => {
    res.json({
        message: '🌿 DETOX 7PRO API - Servidor rodando!',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            progress: '/api/progress',
            tasks: '/api/tasks'
        }
    });
});

// Rota de health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Middleware de erro
app.use((err, req, res, next) => {
    console.error('Erro:', err);
    res.status(500).json({
        error: 'Erro interno do servidor',
        message: err.message
    });
});

// Rota 404
app.use((req, res) => {
    res.status(404).json({
        error: 'Rota não encontrada',
        message: `A rota ${req.method} ${req.path} não existe`
    });
});

// Inicializar banco de dados e servidor
initDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`\n🚀 Servidor DETOX 7PRO rodando na porta ${PORT}`);
            console.log(`📍 http://localhost:${PORT}`);
            console.log(`\n💡 Dica: Execute 'npm run seed' para popular o banco com as 30 tarefas\n`);
        });
    })
    .catch((err) => {
        console.error('❌ Erro ao inicializar banco de dados:', err);
        process.exit(1);
    });
