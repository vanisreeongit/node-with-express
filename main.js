// const http = require('http');
const express = require('express');
const bodyParser = require('body-parser'); // middleware module that parsers req.body in Express application
const app = express();

app.use(bodyParser.urlencoded()); // 
app.use((req, res, next) => {
    console.log('in the middle ware');
    next();
});
app.use('/product', (req, res, next) => {
    console.log(req.body);
    res.redirect("/"); // method provided by express to redirect response to client browser.
});
app.use('/add-product', (req, res, next) => {
    res.send('<form action="/product" method="POST"><input type="text" name="product"/><button type="submit">Add Product</button></form>');
});
app.use('/', (req, res, next) => {
    res.send("<h2>Hello from Express. This is home page!</h2>");
});

// const server = http.createServer(app);
// server.listen(3001);

app.listen(3001);