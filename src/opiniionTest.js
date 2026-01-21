/*
curl -X POST http://localhost:3000/opiniionTest \
-H "Content-Type: application/json" \
-d '{"locationId": "location123", "startDate": "6/1/2015", "endDate": "6/1/2027"}'
*/

import { MongoClient } from 'mongodb';
import { dummyCustomers, dummyLocations, dummyCustomerLogs } from '../data/dummyData.js';

const url = 'mongodb+srv://CarpalCarp:Lotro14Factorio!!@opiniion-cluster0.pyqjpmw.mongodb.net/?appName=Opiniion-Cluster0';
const client = new MongoClient(url);

const dbName = 'Opiniion-Cluster0';

export async function getCustomerLogs(body) {
  try {
    await client.connect();
    console.log('Connected successfully to the server');
    const db = client.db(dbName);

    // await initializeCollections(db)

    const collection = await db.collection('locations').find({}).toArray();
    console.log('collection: ', collection);
  }
  catch (err) {
    console.error(err)
  }
  finally {
    console.log('Closed connection');
    client.close();
  }
}

async function initializeCollections(db) {
  const locations = db.collection('locations');
  const customers = db.collection('customers');
  const customerLogs = db.collection('customerLogs');

  await locations.insertMany(dummyLocations);
  console.log('Added locations collection');
  await customers.insertMany(dummyCustomers);
  console.log('Added customers collection');
  await customerLogs.insertMany(dummyCustomerLogs);
  console.log('Added customerLogs collection');
}
