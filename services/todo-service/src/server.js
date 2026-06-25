require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')

const todoRoutes = require('./routes/todo.routes')

const app = express()

app.use(express.json())
connectDB()

app.use('/api/todos', todoRoutes)

app.listen(process.env.PORT | 5002, () => { 
      console.log(
    "TODO Service Running at 5002"
   );
})