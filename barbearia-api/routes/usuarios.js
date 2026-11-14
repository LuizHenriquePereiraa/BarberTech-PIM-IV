const express = require('express')

const router = express.Router()

const sql = require('mssql')

/*
LISTAR USUÁRIOS
*/

router.get('/', async (req, res) => {

    try {

        const result = await sql.query`
            SELECT * FROM usuarios
        `

        res.json(result.recordset)

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro no servidor')

    }

})

/*
CADASTRAR USUÁRIO
*/

router.post('/', async (req, res) => {

    try {

        const { nome, email, senha } = req.body

        await sql.query`

            INSERT INTO usuarios
            (nome, email, senha)

            VALUES
            (${nome}, ${email}, ${senha})

        `

        res.send('Usuário cadastrado')

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro no servidor')

    }

})

/*
LOGIN
*/

router.post('/login', async (req, res) => {

    try {

        const { email, senha } = req.body

        const result = await sql.query`

            SELECT * FROM usuarios

            WHERE email = ${email}
            AND senha = ${senha}

        `

        if (result.recordset.length > 0) {

            res.json({
                success: true,
                usuario: result.recordset[0]
            })

        } else {

            res.json({
                success: false
            })

        }

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro servidor')

    }

})

module.exports = router