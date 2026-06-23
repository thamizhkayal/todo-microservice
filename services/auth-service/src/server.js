require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')

const authRoutes = require('./routes/auth.routes')

const app = express()

app.use(express.json())
console.log(typeof connectDB,"============")
connectDB()

app.use('/api/auth', authRoutes)

app.listen(process.env.PORT | 5001, () => { 
      console.log(
    "Auth Service Running at 5001"
   );
})