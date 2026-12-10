import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

import * as db from '../db';

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

const createToken = () => {
  return jwt.sign({}, JWT_SECRET, { expiresIn: '1h' });
};

router.post('/login', (req, res, next) => {
  const email = req.body.email;
  const pw = req.body.password;
  db.getDb()
    .db()
    .collection('users')
    .findOne({ email: email })
    .then(userDoc => {
      if (!userDoc) {
        throw Error();
      }
      return bcrypt.compare(pw, userDoc.password);
    })
    .then(result => {
      if (!result) {
        throw Error();
      }
      const token = createToken();
      res.status(200).json({
        message: 'Authentication succeeded.',
        token: token
      });
    })
    .catch(err => {
      res.status(401).json({
        message: 'Authentication failed, invalid username or password.'
      });
    });

  // res.status(200).json({ token: token, user: { email: 'dummy@dummy.com' } });
});

router.post('/signup', (req, res, next) => {
  const email = req.body.email;
  const pw = req.body.password;
  // Hash password before storing it in database => Encryption at Rest
  bcrypt
    .hash(pw, 12)
    .then(hashedPW => {
      // Store hashedPW in database
      db.getDb()
        .db()
        .collection('users')
        .insertOne({
          email: email,
          password: hashedPW
        })
        .then(result => {
          console.log(result);
          const token = createToken();
          res.status(201).json({ token: token, user: { email: email } });
        })
        .catch(err => {
          console.log(err);
          res.status(500).json({ message: 'Creating the user failed.' });
        });
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({ message: 'Creating the user failed.' });
    });
  // Add user to database
});

export default router;
