const router = require('express').Router()

const authProxy = require('../proxy/auth.proxy')
const todoProxy = require('../proxy/todo.proxy')

router.use('/api/v1/auth', authProxy)
router.use('/api/v1/todos', async (req, res) => {
    res.send("TODO service")
 })

module.exports = router