const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, '/views/about.html'));
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '/index.html'));
});

console.log(path.join());


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});