const authMiddleware = require('./middleware/auth.middleware')
const authorize = require('./middleware/role.middleware')

module.exports = {
    authMiddleware,
    authorize,
}
