require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const connectDB = require('./config/db')
const redisClient = require('./config/redis')
const cors = require('cors')

const authRoutes = require('./routes/auth.routes')
const { connectConsumer, consumer1 } = require('./kafka/consumer')

const app = express()
const PORT = process.env.PORT | 5001
app.use(
    cors({
        origin: ['*', 'http://localhost:3000'],
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        credentials: true,
    })
)

app.use(express.json())
app.use(cookieParser())
connectDB()

app.use((req, res, next) => {
    console.log('Auth Service Received:', req.method, req.url)
    next()
})
app.use('/', authRoutes)

async function startServer() {
    try {
        await connectDB()
        await redisClient.connect()
        await connectConsumer(consumer1)

        app.listen(PORT, () => {
            console.log(`🚀 Auth Service Server running on port ${PORT}`)
        })
    } catch (err) {
        console.error('Failed to start application:', err)
        process.exit(1)
    }
}

startServer()
