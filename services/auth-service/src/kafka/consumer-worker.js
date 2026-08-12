const { connectConsumer, consumer1 } = require('./consumer')

connectConsumer(consumer1)
    .then(() => {
        console.log('🚀 Consumer 1 worker started')
    })
    .catch(err => {
        console.error('❌ Consumer 1 worker error:', err)
    })
