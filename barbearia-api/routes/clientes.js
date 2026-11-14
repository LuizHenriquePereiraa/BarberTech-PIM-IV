const express = require('express')

const router = express.Router()

const { sql } = require('../database/connection')

/*
LISTAR CLIENTES
*/

router.get('/', async (req, res) => {

    try {

        const result = await sql.query(`
            SELECT * FROM Clientes
        `)

        res.json(result.recordset)

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro no servidor')

    }

})

/*
CRIAR CLIENTE
*/

router.post('/', async (req, res) => {

    try {

        const { nome, telefone } = req.body

        await sql.query(`
            INSERT INTO Clientes(nome, telefone)
            VALUES('${nome}', '${telefone}')
        `)

        res.send('Cliente cadastrado')

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro ao cadastrar')

    }

})

/*
DELETAR CLIENTE
*/

router.delete('/:id', async (req, res) => {

    try {

        const { id } = req.params

        await sql.query(`
            DELETE FROM Clientes
            WHERE id = ${id}
        `)

        res.send('Cliente deletado')

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro ao deletar')

    }

})

module.exports = router