require('dotenv').config()
const express = require('express')
const morgan = require('morgan')

const router = require('./routes/index')

const app = express()
const PORT = process.env.PORT || 5000;

// app.use(express.json())
app.use(morgan('dev'))

app.get('', async (req, res) => {
    res.send("Gateway default route working")
 })

app.use(router)

app.listen(PORT, () => {
    console.log(`Gateway running at ${PORT} prot `)
 })