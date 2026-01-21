import express from 'express'
import http from 'http';
import morgan from 'morgan';
import { getCustomerLogs } from './src/opiniionTest.js';

const BACKEND_PORT = 3000;

const app = express();
const httpServer = http.createServer(app);

app.use(morgan('dev'));
app.set('etag', false);
app.use(express.json());

app.post('/opiniionTest', (req, res) => {
  getCustomerLogs(req.body);
  res.send(req.body)
});

app.use(function notFoundHandler(req, res) {
  res.status(404).send({
    message: 'Not Found'
  });
});

httpServer.listen(BACKEND_PORT, () => {
  console.log(`Server is running on http://localhost:${BACKEND_PORT}`);
});
