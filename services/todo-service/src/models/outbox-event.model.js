const mongoose = require('mongoose')

const outboxEventSchema = new mongoose.Schema(
    {
        eventId: {
            type: String,
            required: true,
            unique: true,
        },

        topic: {
            type: String,
            required: true,
        },

        payload: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },

        status: {
            type: String,
            enum: ['PENDING', 'PROCESSING', 'PUBLISHED'],
            default: 'PENDING',
        },

        publishedAt: {
            type: Date,
        },
        processingAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
)

module.exports = mongoose.model('OutboxEvent', outboxEventSchema)
