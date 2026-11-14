const express = require('express')

const router = express.Router()

const sql = require('mssql')

/*
LISTAR AGENDAMENTOS
*/

router.get('/', async (req, res) => {

    try {

        const result = await sql.query`
            SELECT * FROM Agendamentos
        `

        res.json(result.recordset)

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro servidor')

    }

})

/*
CRIAR AGENDAMENTO
*/

router.post('/', async (req, res) => {

    try {

        console.log(req.body)

        const {
            cliente,
            email,
            barbeiro,
            servico,
            data,
            horario
        } = req.body

        await sql.query`

            INSERT INTO Agendamentos
            (
                cliente,
                email,
                barbeiro,
                servico,
                data,
                horario
            )

            VALUES
            (
                ${cliente},
                ${email},
                ${barbeiro},
                ${servico},
                ${data},
                ${horario}
            )

        `

        res.send('Agendamento realizado')

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro servidor')

    }

})

/*
HORÁRIOS OCUPADOS
*/

router.get('/ocupados', async (req, res) => {

    try {

        const { barbeiro, data } = req.query

        const result = await sql.query`

            SELECT horario
            FROM Agendamentos

            WHERE barbeiro = ${barbeiro}
            AND data = ${data}

        `

        res.json(result.recordset)

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro servidor')

    }

})

/*
DELETAR AGENDAMENTO
*/

router.delete('/:id', async (req, res) => {

    try {

        const { id } = req.params

        await sql.query`

            DELETE FROM Agendamentos
            WHERE id = ${id}

        `

        res.send('Agendamento cancelado')

    } catch (err) {

        console.log(err)

        res.status(500).send('Erro servidor')

    }

})

module.exports = router