const express = require('express');
const path = require('path');

const router = express.Router();


router.post('/product', (req, res, next) => {
    console.log(req.body);
    res.redirect("/shop"); // method provided by express to redirect response to client browser.
});
router.get('/add-product', (req, res, next) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'add-product.html'));
});

module.exports = router;