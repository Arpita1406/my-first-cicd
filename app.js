
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello! My CI/CD pipeline is working automatically!');
});

module.exports = app;
