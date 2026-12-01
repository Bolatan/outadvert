import { MongoClient, Db } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = process.env.MONGODB_DB || 'skyboard_media';

let client: MongoClient | undefined;
let dbPromise: Promise<Db> | undefined;

export function getDb(): Promise<Db> {
  if (!dbPromise) {
    client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    dbPromise = client.connect().then(() => client!.db(dbName));
  }
  return dbPromise;
}

export async function getCollection<T extends Record<string, unknown> = Record<string, unknown>>(name: string) {
  const db = await getDb();
  return db.collection<T>(name);
}
