// rumquarter.com and www.rumquarter.com permanently redirect to therumquarter.com
const http = require('http');
const TARGET = 'https://therumquarter.com/';
http.createServer((req, res) => {
  res.writeHead(301, { Location: TARGET, 'Cache-Control': 'public, max-age=86400' });
  res.end();
}).listen(process.env.PORT || 3000);
