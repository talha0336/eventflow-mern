const https = require('https');

const keepAlive = (url) => {
  setInterval(() => {
    https.get(url, (res) => {
      console.log(`Keep-alive ping: ${res.statusCode}`);
    }).on('error', (err) => {
      console.log('Keep-alive error:', err.message);
    });
  }, 10 * 60 * 1000); // every 10 minutes
};

module.exports = keepAlive;