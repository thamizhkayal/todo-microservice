require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const redisClient = require('./config/redis')

const todoRoutes = require('./routes/todo.routes')
const { connectProducer } = require('./kafka/producer')

const processOutbox = require('./workers/outbox.worker')

const app = express()
const PORT = process.env.PORT | 5002
app.use(express.json())

app.use('/', todoRoutes)

async function startServer() {
    try {
        await connectDB()
        await redisClient.connect()
        await connectProducer()

        setInterval(() => {
            processOutbox()
        }, 60000) // Process outbox events every 1 minute

        setInterval(
            () => {
                recoverStuckEvents()
            },
            1000 * 60 * 5
        ) // Recover stuck events every 5 minutes
        app.listen(PORT, () => {
            console.log(`🚀 TODO Service Server running on port ${PORT}`)
        })
    } catch (err) {
        console.error('Failed to start application:', err)
        process.exit(1)
    }
}

startServer()
