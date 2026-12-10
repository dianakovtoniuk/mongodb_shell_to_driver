import path from 'path';

import express from 'express';
import bodyParser from 'body-parser';

import productRoutes from './routes/products';
import authRoutes from './routes/auth';
import * as db from './db';

const app = express();

app.use(bodyParser.json());
app.use('/images', express.static(path.join('backend/images')));

app.use((req, res, next) => {
  // Set CORS headers so that the React SPA is able to communicate with this server
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET,POST,PUT,PATCH,DELETE,OPTIONS'
  );
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.use('/products', productRoutes);
app.use('/', authRoutes);

db.initDb(err => {
  if (err) {
    console.log(err);
  } else {
    app.listen(process.env.PORT || 3100);
  }
});
