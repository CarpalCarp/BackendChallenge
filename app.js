import express from 'express'
import http from 'http';
import morgan from 'morgan';

const BACKEND_PORT = 3000;

const app = express();
const httpServer = http.createServer(app);

app.use(morgan('dev'));
app.set('etag', false);

httpServer.listen(BACKEND_PORT, () => {
  console.log(`Server is running on http://localhost:${BACKEND_PORT}`);
});
