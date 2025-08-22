const http = require('http');
const https = require('https');

const PORT = 3000;

function getLatestStories(callback) {
  https.get('https://time.com/feed/', (response) => {
    let xml = '';
    response.on('data', chunk => {
      xml += chunk;
    });
    response.on('end', () => {
      try {
        const allStories = [];
        const itemRegex = /<item>([\s\S]*?)<\/item>/g;
        let match;
        while ((match = itemRegex.exec(xml)) !== null) {
          const itemBlock = match[1];
          const titleMatch = itemBlock.match(/<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/);
          const linkMatch = itemBlock.match(/<link>(.*?)<\/link>/);
          if (titleMatch && linkMatch) {
            allStories.push({
              title: titleMatch[1].trim(),
              link: linkMatch[1].trim()
            });
          }
        }
        const latestStories = allStories.slice(0,6);
        callback(null, latestStories);
      } catch (err) {
        callback(err);
      }
    });
  }).on('error', err => {
    callback(err);
  });
}
const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/getTimeStories') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    getLatestStories((err, stories) => {
      if (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ error: 'Failed to fetch stories' }));
        return;
      }
      res.writeHead(200);
      res.end(JSON.stringify(stories));
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`API available at http://localhost:${PORT}/getTimeStories`);
});