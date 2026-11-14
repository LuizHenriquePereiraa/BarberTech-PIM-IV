const express = require('express')
const cors = require('cors')

const usuariosRoutes = require('./routes/usuarios')

const agendamentosRoutes = require('./routes/agendamentos')

const { connectDB } = require('./database/connection')

const clientesRoutes = require('./routes/clientes')

const adminRoutes = require('./routes/admin')

const app = express()

app.use(cors())
app.use(express.json())

async function startServer() {

    await connectDB()

    app.use('/clientes', clientesRoutes)

    app.use('/usuarios', usuariosRoutes)

    app.use('/agendamentos', agendamentosRoutes)

    app.use('/admin', adminRoutes);

    app.get('/', (req, res) => {

        res.send('API funcionando')

    })

    app.listen(3000, () => {

        console.log('Servidor rodando na porta 3000')

    })

}

startServer()