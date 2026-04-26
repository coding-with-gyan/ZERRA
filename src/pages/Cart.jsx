import React from 'react';
import { Trash2, CreditCard, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart } = useAppContext();

  const getPrice = (item) => {
    return item.type === 'petty' 
      ? item.product.pricePerPetty * item.quantity 
      : item.product.pricePerBottle * item.quantity;
  };

  const total = cart.reduce((acc, item) => acc + getPrice(item), 0);

  if (cart.length === 0) {
    return (
      <div className="container empty-cart">
        <div className="glass empty-cart-box">
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added any ZEIRRA water to your cart yet.</p>
          <Link to="/" className="btn btn-primary mt-4">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1 className="page-title text-gradient">Your Cart</h1>
      
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item, index) => (
            <div key={`${item.product.id}-${item.type}`} className="cart-item glass">
              <img src={item.product.image} alt={item.product.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3>{item.product.name}</h3>
                <p className="cart-item-type">
                  {item.quantity} x {item.type === 'petty' ? 'Petty' : 'Bottle'}
                  {item.type === 'petty' && ` (${item.product.bottlesPerPetty} bottles)`}
                </p>
                <div className="cart-item-price">${getPrice(item).toFixed(2)}</div>
              </div>
              <button 
                className="btn-icon danger-icon" 
                onClick={() => removeFromCart(item.product.id, item.type)}
                title="Remove Item"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary glass">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span>Free</span>
          </div>
          <hr className="summary-divider" />
          <div className="summary-row total">
            <span>Total</span>
            <span className="text-gradient">${total.toFixed(2)}</span>
          </div>
          
          <button className="btn btn-primary checkout-btn">
            <CreditCard size={20} /> Checkout
          </button>
          
          <Link to="/" className="continue-shopping">
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
