const Todo = require('../models/todo.model')
const redisClient = require('../config/redis')

exports.createTodo = async (req, res) => {
    try {
        const todo = await Todo.create({
            userId: req.user.userId,

            title: req.body.title,
        })

        res.status(201).json(todo)
    } catch (err) {
        res.status(500).json(err)
    }
}

exports.getTodos = async (req, res) => {
    const cacheKey = `todos:${req.user.userId}`
    const cachedTodos = await redisClient.get(cacheKey)

    if (cachedTodos) {
        console.log('⚡ Cache Hit  =======>')
        return res.json(JSON.parse(cachedTodos))
    }

    console.log('💾 Cache Miss =======>')

    const todos = await Todo.find({
        userId: req.user.userId,
    })

    await redisClient.set(cacheKey, JSON.stringify(todos), {
        EX: 60,
    })

    res.json(todos)
}

exports.updateTodo = async (req, res) => {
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
