import React, { useContext, useEffect, useState } from 'react'
import { CartContext } from '../context/CartContext';
import axios from 'axios';

const Cart = ({ setShowCart, setShowSuccessPopup, setOrderTotal }) => {
    const { cartItems, addItem, decreaseItem, removeItem, clearCart } = useContext(CartContext);
    

    const handleCheckout = async () => {
        try {
            const response = await axios.post('http://localhost:3000/checkout', { cartItems });
            // setting order total and show popup
            setOrderTotal(response.data.totalBill);
            setShowSuccessPopup(true);
            
            // clearing cart and hiding popup after a delay
            setTimeout(() => {
                localStorage.removeItem('ecommerce-cart-items');
                clearCart();
                setShowSuccessPopup(false);
                setShowCart(false);
            }, 4000);
            
        } catch (error) {
            console.error('Error during checkout:', error);
            alert('Checkout failed. Please try again.');
        }
    }
    return (
        <>
            <div className='cart-container'>
                <h2 className='cart-title'><button className='close-cart-btn' onClick={() => setShowCart(false)}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} color={"#f6ebeb"} fill={"none"}>
                    <path d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18" stroke="#f6ebeb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg></button> Cart</h2>
                {cartItems.length === 0 ? (
                    <p className='cart-empty-message'>Your cart is empty</p>
                ) : (
                    <ul>
                        {cartItems.map(item => (
                            <li key={item.id} className='cart-item'>
                                <div className="cart-left-side">
                                    <img src={item.thumbnail} alt={item.title} className='cart-item-image' />
                                </div>
                                <div className="cart-right-side">
                                    <h3 className='cart-item-title'>{item.title}</h3>
                                    <p className='cart-item-price'>₹{Math.round(item.price).toLocaleString()}</p>
                                    <div className="cart-options">
                                        <button className='cart-quantity-btn' onClick={() => decreaseItem(item.id)}>-</button>
                                        <p className='cart-item-quantity'>{item.quantity}</p>
                                        <button className='cart-quantity-btn' onClick={() => addItem(item)}>+</button>
                                        <button className='cart-remove-btn' onClick={() => removeItem(item.id)}>Remove</button>
                                    </div>
                                </div>
                            </li>
                        ))}
                        <div className="checkout-container">
                            <button className='checkout-button' onClick={handleCheckout}>Checkout Now</button>
                        </div>
                    </ul>
                )}
            </div>
        </>
    )
}

export default Cart
