import express from 'express';
import { getCustomerLogs } from '../src/opiniionTest.js';

export const router = express.Router();

router.post('/opiniionTest', async (req, res) => {
  const customerLogs = await getCustomerLogs(req.body);
  res.status(200).send(customerLogs);
});
