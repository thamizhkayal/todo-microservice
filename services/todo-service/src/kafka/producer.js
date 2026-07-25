const kafka = require('./kafka.client')

const producer = kafka.producer()

const connectProducer = async () => { 
    await producer.connect();
    console.log('✅ Kafka Producer Connected in Todo service')
}

const publish = async (topic, message) => {
    await producer.send({
        topic,
        messages: [
            {
                value: JSON.stringify(message),
            },
        ],
    })
    console.log('✅ Published')
}
 

module.exports = {  connectProducer, publish }