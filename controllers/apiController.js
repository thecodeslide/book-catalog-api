const Books = require('../models/bookModel');
const Users = require('../models/userModel');

module.exports = app => {
  // List all books
  app.get('/api/books', async (req, res) => {
    try {
      const books = await Books.find();
      res.send(books);
    } catch (e) {
      res.status(500).send({ error: 'Server error' });
    }
  });

  // Create a book
  app.post('/api/books', async (req, res) => {
    try {
      const { author, title, pricing } = req.body;
      const book = await Books.create({ author, title, pricing });
      res.status(201).send(book);
    } catch (e) {
      res.status(400).send({ error: 'Invalid book data' });
    }
  });

  // Get one book
  app.get('/api/book/:id', async (req, res) => {
    try {
      const book = await Books.findById(req.params.id);
      if (!book) return res.status(404).send({ error: 'Book not found' });
      res.send(book);
    } catch (e) {
      res.status(400).send({ error: 'Invalid book ID' });
    }
  });

  // Update a book: only the fields that were sent
  app.patch('/api/book/:id', async (req, res) => {
    try {
      const updates = {};
      for (const field of ['author', 'title', 'pricing']) {
        if (req.body[field] !== undefined) updates[field] = req.body[field];
      }
      const book = await Books.findByIdAndUpdate(req.params.id, updates,
        { new: true, runValidators: true });
      if (!book) return res.status(404).send({ error: 'Book not found' });
      res.send(book);
    } catch (e) {
      res.status(400).send({ error: 'Invalid request' });
    }
  });

  // Delete a book
  app.delete('/api/book/:id', async (req, res) => {
    try {
      const book = await Books.findByIdAndDelete(req.params.id);
      if (!book) return res.status(404).send({ error: 'Book not found' });
      res.send({ message: 'Book deleted' });
    } catch (e) {
      res.status(400).send({ error: 'Invalid book ID' });
    }
  });

  // Log in
  app.post('/api/users/login', async (req, res) => {
    try {
      const user = await Users.findByCredentials(req.body.email, req.body.password);
      res.send(user);
    } catch (e) {
      res.status(400).send({ error: 'Unable to login' });
    }
  });

  // Get a user's public profile
  app.get('/api/users/:username', async (req, res) => {
    try {
      const user = await Users.findOne({ username: req.params.username });
      if (!user) return res.status(404).send({ error: 'User not found' });
      res.send(user);
    } catch (e) {
      res.status(500).send({ error: 'Server error' });
    }
  });
};
