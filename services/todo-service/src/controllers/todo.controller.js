const Todo = require('../models/todo.model')
const redisClient = require('../config/redis')
const { publish } = require('../kafka/producer')
const TOPICS = require('../kafka/topics')

exports.createTodo = async (req, res) => {
    try {
        await redisClient.del(`todos:${req.user.userId}`)
    } catch (err) {
        console.log('redis error =======>', err.message)
    }
    try {
        const todo = await Todo.create({
            userId: req.user.userId,

            title: req.body.title,
        })

        // kafka
        await publish(TOPICS.TODO_CREATED, {
            event: TOPICS.TODO_CREATED,
            todoId: todo._id,
            title: todo.title,
            userId: todo.userId,
        })

        return res.status(201).json(todo)
    } catch (err) {
        console.error('❌ Create Todo Error')
        console.error(err)
        console.error(err.stack)

        res.status(500).json({
            message: err.message,
        })
    }
}

exports.getTodos = async (req, res) => {
    const cacheKey = `todos:${req.user.userId}`
    let cachedTodos = null

    try {
        cachedTodos = await redisClient.get(cacheKey)
    } catch (err) {
        console.error('Redis GET failed:', err.message)
    }

    if (cachedTodos) {
        return res.json(JSON.parse(cachedTodos))
    }

    const todos = await Todo.find({ userId: req.user.userId }).sort({ createdAt: -1 })

    try {
        await redisClient.set(cacheKey, JSON.stringify(todos), {
            EX: 60,
        })
    } catch (err) {
        console.error('Redis SET failed:', err.message)
    }

    return res.json(todos)
}

exports.updateTodo = async (req, res) => {
    try {
        await redisClient.del(`todos:${req.user.userId}`)
    } catch (err) {
        console.log('redis error =======>', err.message)
    }
    const todo = await Todo.findOneAndUpdate(
        {
            _id: req.params.id,
            userId: req.user.userId,
        },

        {
            completed: true,
        },

        {
            new: true,
        }
    )

    res.json(todo)
}

exports.deleteTodo = async (req, res) => {
    try {
        await redisClient.del(`todos:${req.user.userId}`)
    } catch (err) {
        console.log('redis error =======>', err.message)
    }
    const todo = await Todo.findOneAndDelete({
        _id: req.params.id,
        ...(req.user.role === 'ADMIN' ? {} : { userId: req.user.userId }),
    })

    if (!todo) {
        return res.status(403).json({
            success: false,
            message: 'Forbidden',
        })
    }

    res.json({
        message: 'Deleted',
    })
}
