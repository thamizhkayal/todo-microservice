require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const connectDB = require('./config/db')

const authRoutes = require('./routes/auth.routes')

const app = express()

app.use(express.json())
app.use(cookieParser())
connectDB()

app.use('/api/auth', authRoutes)

app.listen(process.env.PORT | 5001, () => { 
      console.log(
    "Auth Service Running at 5001"
   );
})