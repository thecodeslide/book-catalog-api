const Books = require('../models/bookModel');
const Users = require('../models/userModel');

module.exports = (app) => {
  // Seed routes are for local development only
  if (process.env.NODE_ENV === 'production') return;

  app.get('/api/setupBooks', async (req, res) => {
    try {
      if (await Books.countDocuments() > 0) {
        return res.status(409).send({ error: 'Books already loaded' });
      }
      const books = await Books.create([
        { author: 'test', title: 'buy milk', pricing: 1 },
        { author: 'test', title: 'dead fog', pricing: 2 },
        { author: 'test', title: 'alpha rome', pricing: 3 }
      ]);
      res.status(201).send(books);
    } catch (e) {
      res.status(500).send({ error: 'Could not load books' });
    }
  });

  app.get('/api/setupUsers', async (req, res) => {
    try {
      if (await Users.countDocuments() > 0) {
        return res.status(409).send({ error: 'Users already loaded' });
      }
      const users = await Users.create([
        { username: 'west', email: 'wes101', password: 'wes101' },
        { username: 'testuser', email: 'testuser101', password: 'testuser101' }
      ]);
      res.status(201).send(users);
    } catch (e) {
      res.status(400).send({ error: 'Could not load users' });
    }
  });
};
