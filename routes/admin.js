const express = require('express');

const router = express.Router();

router.post('/product', (req, res, next) => {
    console.log(req.body);
    res.redirect("/shop"); // method provided by express to redirect response to client browser.
});
router.get('/add-product', (req, res, next) => {
    res.send('<form action="/admin/product" method="POST"><input type="text" name="product"/><button type="submit">Add Product</button></form>');
});

module.exports = router;