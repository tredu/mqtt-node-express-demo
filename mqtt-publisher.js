const mqtt = require('mqtt');

// Connect to the local/online broker
const client = mqtt.connect('mqtt://localhost:1883');
// const client = mqtt.connect('mqtt://test.mosquitto.org');
// const client = mqtt.connect('mqtt://raspi.local:1883');

client.on('connect', () => {
  console.log('Connected to MQTT broker');
  setInterval(() => {
    const message = `Hello at ${new Date().toISOString()}`;
    client.publish('anything/something', message);
    console.log('Published:', message);
  }, 10000); // 10 seconds
});