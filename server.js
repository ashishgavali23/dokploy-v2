const http = require('http');
http.createServer((req, res) => {
  res.end('Hello ' + process.env.APP_NAME);
}).listen(3000, '0.0.0.0');
