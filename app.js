import express from 'express'
import http from 'http';
import morgan from 'morgan';
import { router } from './routes/customer.routes.js';

const BACKEND_PORT = 3000;

const app = express();
const httpServer = http.createServer(app);

app.use(morgan('dev'));
app.set('etag', false);
app.use(express.json());

app.use('', router);

app.use(function notFoundHandler(req, res) {
  res.status(404).send({
    message: 'Not Found'
  });
});

httpServer.listen(BACKEND_PORT, () => {
  console.log(`Server is running on http://localhost:${BACKEND_PORT}`);
});
