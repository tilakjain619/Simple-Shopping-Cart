const cartItems = require('../data/products.json');

// return all products
const getAllProducts = (req, res) => {
    res.status(200).json(cartItems);
};

module.exports = {
    getAllProducts
};