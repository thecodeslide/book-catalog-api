const express = require('express');
const app = express();

// Global Middleware (Express 4.16+ has JSON/URL parsing built in)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const port = process.env.PORT || 3000;

const mongoose = require('mongoose');
const config = require('./config');
const setupController = require('./controllers/setupController');
const apiController = require('./controllers/apiController');

mongoose.connect(config.getDBConnectionString(), { useNewUrlParser: true, useUnifiedTopology: true });
const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error: "));
db.once("open", () => {
  console.log("Connected successfully");
});

setupController(app);
apiController(app);

app.listen(port, () => {
  console.log("I'm running. ..");
});
