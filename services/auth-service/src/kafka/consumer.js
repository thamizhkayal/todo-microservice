const kafka = require('./kafka.client')
const TOPICS = require('./topics')

const consumer = kafka.consumer({
    groupId: "auth-service-group"
})

const connectConsumer = async () => { 
    await consumer.connect()
    console.log('✅ Kafka Consumer Connected in auth service')
    
    await consumer.subscribe({
        topic: TOPICS.TODO_CREATED,
        fromBeginning:true
    })
    console.log('✅ Subscribed to', TOPICS.TODO_CREATED)
    
    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
               const data = JSON.parse(message.value.toString())

               console.log('=================================')
               console.log('Topic:', topic)
               console.log('Partition:', partition)
               console.log('Offset:', message.offset)
               console.log('Message:', data)
               console.log('=================================')
         }
    })
}

module.exports = {
    connectConsumer,
}