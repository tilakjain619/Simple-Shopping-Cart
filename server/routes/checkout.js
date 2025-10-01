const router = require('express').Router();
const cartController = require('../controllers/checkoutController');

// Route to get all items in the cart
router.post('/', cartController.getCartItems);

module.exports = router;