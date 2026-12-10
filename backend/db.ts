import { MongoClient } from 'mongodb';

let _db: MongoClient | undefined;

export const initDb = (callback: (err: Error | null, db?: MongoClient) => void) => {
  if (_db) {
    console.log('Database is already initialized!');
    return callback(null, _db);
  }
  const url = process.env.MONGODB_URI;
  if (!url) {
    return callback(new Error('MONGODB_URI is not set'));
  }
  MongoClient.connect(url, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(client => {
      _db = client;
      callback(null, _db);
    })
    .catch(err => {
      callback(err);
    });
};

export const getDb = (): MongoClient => {
  if (!_db) {
    throw Error('Database not initialzed');
  }
  return _db;
};
