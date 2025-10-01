// Get all items in the cart and return success message
const getCartItems = (req, res) => {
    try {
        const {cartItems} = req.body;
        if (!cartItems || cartItems.length === 0) {
            return res.status(200).json({ error: 'Cart is empty' });
        }
        console.log(`\nCart received successfully\nTotal Items: ${cartItems.length}`);
        const totalBill = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
        res.status(200).json({message: 'Checkout successful', cartItems, totalBill});
    } catch (error) {
        console.error('Error fetching cart items:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

module.exports = {
    getCartItems
};