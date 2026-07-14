const router = require('express').Router()

const { createTodo, deleteTodo, getTodos, updateTodo } = require('../controllers/todo.controller')
// const authMiddleware = require('../middleware/auth.middleware')
// const authorize = require('../middleware/role.middleware')
const { authMiddleware,authorize } = require('shared-auth')

router.post('/', authMiddleware, createTodo)

router.get('/', authMiddleware, getTodos)

router.put('/:id', authMiddleware, updateTodo)

router.delete('/:id', authMiddleware, authorize('USER', 'ADMIN'), deleteTodo)

module.exports = router
