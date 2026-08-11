require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const redisClient = require('./config/redis')

const todoRoutes = require('./routes/todo.routes')
const { connectProducer } = require('./kafka/producer')

const app = express()
const PORT = process.env.PORT | 5002
app.use(express.json())

app.use('/', todoRoutes)

async function startServer() {
    try {
        await connectDB()
        await redisClient.connect()
        await connectProducer()

        app.listen(PORT, () => {
            console.log(`🚀 TODO Service Server running on port ${PORT}`)
        })
    } catch (err) {
        console.error('Failed to start application:', err)
        process.exit(1)
    }
}

startServer()
