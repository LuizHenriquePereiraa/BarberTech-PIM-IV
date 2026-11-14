
require('dotenv').config();

const bcrypt = require('bcryptjs');
const { connectDB, sql } = require('../database/connection');

async function criarAdmin() {
    try {
        // EDITE ESTES DADOS
        const nome = 'Luiz';
        const email = 'luiz@barbearia.com';
        const senha = 'barbeiro123';

        await connectDB();

        // Verifica se o e-mail já existe
        const existe = await sql.query`
            SELECT id FROM Administradores
            WHERE email = ${email}
        `;

        if (existe.recordset.length > 0) {
            console.log('Este administrador já existe!');
            return;
        }

        // Protege a senha
        const senhaHash = await bcrypt.hash(senha, 12);

        // Cadastra no banco
        await sql.query`
            INSERT INTO Administradores
            (nome, email, senha)
            VALUES
            (${nome}, ${email}, ${senhaHash})
        `;

        console.log('Administrador cadastrado com sucesso!');
        console.log('E-mail:', email);

    } catch (erro) {
        console.log('Erro:', erro);
    } finally {
        await sql.close();
    }
}

criarAdmin();
