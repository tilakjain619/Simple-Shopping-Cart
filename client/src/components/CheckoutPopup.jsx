import React from 'react'

const CheckoutPopup = ({ orderTotal }) => {
  return (
    <div className="success-popup-overlay">
                    <div className="success-popup">
                        <div className="success-icon">
                            <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="50" cy="50" r="50" fill="rgb(255, 213, 0)" className="success-circle"/>
                                <path d="M30 50L42 62L70 34" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="success-checkmark"/>
                            </svg>
                        </div>
                        <h2 className="success-title">Order Successful!</h2>
                        <p className="success-message">Thank you for your purchase</p>
                        <div className="success-total">
                            <span className="total-label">Total Amount:</span>
                            <span className="total-amount">₹{Math.round(orderTotal).toLocaleString()}</span>
                        </div>
                        <div className="success-loading">
                            <div className="loading-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <p>Order Confirmed...</p>
                            <p>Will automatically close these.</p>
                        </div>
                    </div>
                </div>
  )
}

export default CheckoutPopup
