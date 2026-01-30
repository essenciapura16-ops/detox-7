const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.DB_PATH || path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Inicializar banco de dados
const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Tabela de Usuários
      db.run(`
        CREATE TABLE IF NOT EXISTS usuarios (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nome TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          senha_hash TEXT NOT NULL,
          data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) console.error('Erro ao criar tabela usuarios:', err);
      });

      // Tabela de Progresso
      db.run(`
        CREATE TABLE IF NOT EXISTS progresso (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          id_usuario INTEGER NOT NULL,
          dia_atual INTEGER DEFAULT 1,
          dias_concluidos TEXT DEFAULT '[]',
          porcentagem_conclusao REAL DEFAULT 0,
          ultima_atualizacao DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
        )
      `, (err) => {
        if (err) console.error('Erro ao criar tabela progresso:', err);
      });

      // Tabela de Tarefas Diárias
      db.run(`
        CREATE TABLE IF NOT EXISTS tarefas_diarias (
          dia INTEGER PRIMARY KEY,
          titulo TEXT NOT NULL,
          objetivo TEXT NOT NULL,
          exercicio TEXT NOT NULL,
          receita_nome TEXT NOT NULL,
          receita_tipo TEXT NOT NULL,
          receita_ingredientes TEXT NOT NULL,
          receita_preparo TEXT NOT NULL,
          receita_beneficios TEXT NOT NULL,
          tempo_estimado INTEGER NOT NULL
        )
      `, (err) => {
        if (err) {
          console.error('Erro ao criar tabela tarefas_diarias:', err);
          reject(err);
        } else {
          console.log('✅ Banco de dados inicializado com sucesso!');
          resolve();
        }
      });
    });
  });
};

module.exports = { db, initDatabase };
