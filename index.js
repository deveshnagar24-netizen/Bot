const bedrock = require('bedrock-protocol');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot Online!'));
app.listen(process.env.PORT || 3000);

function startBot() {
  const client = bedrock.createClient({
    host: 'APNA_IP_YAHAN_DALEIN',
    port: 19132, // Apna Port dalein
    username: 'AFK_Bot',
    offline: true
  });
  client.on('disconnect', () => setTimeout(startBot, 10000));
  client.on('error', () => setTimeout(startBot, 10000));
}
startBot();
