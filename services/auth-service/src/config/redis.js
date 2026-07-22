const { createClient } = require('redis')

const client = createClient({
    url: process.env.REDIS_URL,
})

client.on('connect', () => {
    console.log('🟢 Redis Connected to Auth Service')
})

client.on('error', err => {
    console.error('🔴 Redis Error: in Auth Service', err.message)
})

module.exports = client