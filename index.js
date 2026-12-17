const bedrock = require('bedrock-protocol');
const http = require('http');

// Render ke port 10000 ko active rakhne ke liye
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Bot is running!');
});
server.listen(process.env.PORT || 10000);

function startBot() {
  const client = bedrock.createClient({
    host: 'optridentsmp.falixsrv.me',
    port: 26996,
    username: 'AFKBot',     // Apne bot ka naam
    version: '1.26.70',     // Apne server ka exact Minecraft Bedrock version dalein
    offline: true,          // Cracked server ke liye
    skipPing: true,         // Ping/Discovery error skip karne ke liye
    transport: 'raknet',    // Direct RakNet connection ke liye
    connectTimeout: 15000   // Connection timeout 15 second
  });

  client.on('join', () => {
    console.log('Bot server me join ho gaya hai!');
  });

  client.on('spawn', () => {
    console.log('Bot world me spawn ho gaya hai!');
  });

  client.on('disconnect', (packet) => {
    console.log('Bot disconnect ho gaya, 10 second me wapas try karega...', packet);
    setTimeout(startBot, 10000);
  });

  client.on('error', (err) => {
    console.log('Error aaya:', err.message);
  });
}

startBot();
