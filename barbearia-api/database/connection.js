
require('dotenv').config();

const sql = require('mssql');

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,

    options: {
        trustServerCertificate: true
    }
};

async function connectDB() {
    try {
        await sql.connect(config);
        console.log('Banco conectado com sucesso');
    } catch (err) {
        console.log('Erro ao conectar ao banco:', err);
        throw err;
    }
}

module.exports = {
    connectDB,
    sql
};