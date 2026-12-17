const bedrock = require('bedrock-protocol');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot Online!'));
app.listen(process.env.PORT || 3000);

function startBot() {
  const client = bedrock.createClient({
    host: 'bedrock.indernos.in',
    port: 18490, //
    username: 'AFK_Bot',
    offline: true
  });
  client.on('disconnect', () => setTimeout(startBot, 10000));
  client.on('error', () => setTimeout(startBot, 10000));
}
startBot();
