// for setting up the express server
// keeping separate (app and actual server) for testing purposes
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/products', require('./routes/products'));
app.use('/checkout', require('./routes/checkout'));

module.exports = app;