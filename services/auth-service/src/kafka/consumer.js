const kafka = require('./kafka.client')
const ProcessedEvent = require('../models/processed-event.model')
const TOPICS = require('./topics')

const consumer1 = kafka.consumer({
    groupId: 'auth-service-group',
})

const consumer2 = kafka.consumer({
    groupId: 'analytics-group',
})

const MAX_RETRIES = 3
const DLT_TOPIC = 'todo.created.DLT'

const processMessage = async data => {
    console.log('🔥 Processing:', data)

    // Simulate failure
    if (data.title === 'DLT_TEST') {
        throw new Error('Simulated processing failure')
    }

    console.log('✅ Processing successful')
}

const connectConsumer = async consumer => {
    await consumer.connect()
    console.log('✅ Kafka Consumer Connected in auth service')

    await consumer.subscribe({
        topic: TOPICS.TODO_CREATED,
        fromBeginning: true,
    })
    console.log('✅ Subscribed to', TOPICS.TODO_CREATED)

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log(`📩 Received message from partition: ${partition}`)

            const data = JSON.parse(message.value.toString())

            console.log('=================================')
            console.log('Topic:', topic)
            console.log('Partition:', partition)
            console.log('Offset:', message.offset)
            console.log('Message:', data)
            console.log('=================================')

            const existingEvent = await ProcessedEvent.findOne({
                eventId: data.eventId,
            })
            if (existingEvent) {
                console.log(`⏭️ Event already processed: ${data.eventId}`)

                return
            }
            // Your actual business logic goes here
            console.log('🔥 Processing event...')

            await ProcessedEvent.create({
                eventId: data.eventId,
            })

            console.log(`✅ Event processed: ${data.eventId}`)
        },
    })
}

module.exports = {
    connectConsumer,
    consumer2,
    consumer1,
}
