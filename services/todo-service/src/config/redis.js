const { createClient } = require('redis')

const client = createClient({
    url: process.env.REDIS_URL,
})
client.on('connect', () => {
    console.log('🟢 Redis Connected to TODO service')
})

client.on('error', err => {
    console.error('🔴 Redis Error: in TODO service', err.message)
})
 
module.exports = client