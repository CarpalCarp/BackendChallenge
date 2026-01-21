// mongodb+srv://CarpalCarp:Lotro14Factorio!!@opiniion-cluster0.pyqjpmw.mongodb.net/?appName=Opiniion-Cluster0
import { MongoClient } from 'mongodb';

const url = 'mongodb+srv://CarpalCarp:Lotro14Factorio!!@opiniion-cluster0.pyqjpmw.mongodb.net/?appName=Opiniion-Cluster0';
const client = new MongoClient(url);

const dbName = 'OpiniionAssessment';

export async function getCustomerLogs() {
  try {
    await client.connect();
    console.log('Connected successfully to server');
  }
  catch (err) {
    console.error(err)
  }
  finally {
    console.log('Closed connection');
    client.close();
  }
}
