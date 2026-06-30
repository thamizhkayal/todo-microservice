const router = require('express').Router()

const createProxy = require('../proxy/createProxy')

router.use(
    '/api/v1/auth',
    createProxy({ target: process.env.AUTH_SERVICE, pathRewrite: { '^/api/v1/auth': '' } })
)
router.use(
    '/api/v1/todos',
    createProxy({ target: process.env.TODO_SERVICE, pathRewrite: { '^/api/v1/todos': '' } })
)

module.exports = router