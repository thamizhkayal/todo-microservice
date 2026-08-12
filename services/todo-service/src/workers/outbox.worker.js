const OutboxEvent = require('../models/outbox-event.model')
const { publish } = require('../kafka/producer')

const processOutbox = async () => {
    try {
        const event = await OutboxEvent.findOneAndUpdate(
            { status: 'PENDING' },
            {
                $set: {
                    status: 'PROCESSING',
                    processingAt: new Date(),
                },
            },
            {
                new: true,
            }
        )
        if (!event) {
            return
        }
        console.log(`📤 Publishing outbox event: ${event.eventId}`)
        try {
            await publish(event.topic, event.payload)

            event.status = 'PUBLISHED'
            event.publishedAt = new Date()

            await event.save()

            console.log(`✅ Published: ${event.eventId}`)
        } catch (error) {
            console.error(`❌ Failed to publish ${event.eventId}:`, error.message)
        }
    } catch (error) {
        console.error('❌ Outbox worker error:', error.message)
    }
}

const recoverStuckEvents = async () => {
    const timeout = new Date(Date.now() - 60 * 1000)
    const result = await OutboxEvent.updateMany(
        {
            status: 'PROCESSING',
            processingAt: {
                $lt: timeout,
            },
        },
        {
            $set: {
                status: 'PENDING',
            },
            $unset: {
                processingAt: '',
            },
        }
    )

    if (result.modifiedCount > 0) {
        console.log(`🔄 Recovered ${result.modifiedCount} stuck event(s)`)
    }
}
module.exports = processOutbox
