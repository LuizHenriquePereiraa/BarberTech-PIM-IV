
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sql } = require('../database/connection');

// LOGIN DO ADMINISTRADOR
router.post('/login', async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                success: false,
                mensagem: 'Informe o e-mail e a senha.'
            });
        }

        const result = await sql.query`
            SELECT id, nome, email, senha
            FROM Administradores
            WHERE email = ${email}
        `;

        if (result.recordset.length === 0) {
            return res.status(401).json({
                success: false,
                mensagem: 'E-mail ou senha incorretos.'
            });
        }

        const admin = result.recordset[0];

        const senhaCorreta = await bcrypt.compare(
            senha,
            admin.senha
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                success: false,
                mensagem: 'E-mail ou senha incorretos.'
            });
        }

        const token = jwt.sign(
            {
                id: admin.id,
                role: 'admin'
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '8h'
            }
        );

        res.json({
            success: true,
            token,
            administrador: {
                id: admin.id,
                nome: admin.nome,
                email: admin.email
            }
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            success: false,
            mensagem: 'Erro ao realizar login.'
        });
    }
});

module.exports = router;
