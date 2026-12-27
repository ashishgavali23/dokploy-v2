const http = require('http');
const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGO_URL);

async function start() {
  await client.connect();
  const visits = client.db('shop').collection('visits');
  http.createServer(async (req, res) => {
    if (req.url === '/') await visits.insertOne({ time: new Date() });
    res.end('Visits: ' + await visits.countDocuments());
  }).listen(3000, '0.0.0.0');
}
start();
