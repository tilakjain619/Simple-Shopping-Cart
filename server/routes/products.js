const productsController = require('../controllers/productsController');
const router = require('express').Router();

// Route to get all products
router.get('/', productsController.getAllProducts);

module.exports = router;