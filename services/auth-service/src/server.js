require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const connectDB = require('./config/db')
const cors = require('cors')

const authRoutes = require('./routes/auth.routes')

const app = express()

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
    console.log("Auth Service Received:", req.method, req.url);
    next();
});
app.use('/', authRoutes)

app.listen(process.env.PORT | 5001, () => { 
      console.log(
    "Auth Service Running at 5001"
   );
})