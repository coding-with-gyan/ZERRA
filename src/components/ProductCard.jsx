import React, { useState } from 'react';
import { ShoppingCart, Package } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useAppContext();
  const [purchaseType, setPurchaseType] = useState('bottle');
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, purchaseType, quantity);
    // Could add a toast notification here
  };

  const isPetty = purchaseType === 'petty';
  const price = isPetty ? product.pricePerPetty : product.pricePerBottle;

  return (
    <div className="product-card glass">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-badge">{product.size}</div>
      </div>
      
      <div className="product-details">
        <h3>{product.name}</h3>
        <p className="stock-info">
          In Stock: <span>{product.stock} {isPetty ? 'petties' : 'bottles'}</span>
        </p>

        <div className="purchase-options">
          <button 
            className={`option-btn ${!isPetty ? 'active' : ''}`}
            onClick={() => setPurchaseType('bottle')}
          >
            Per Bottle
          </button>
          <button 
            className={`option-btn ${isPetty ? 'active' : ''}`}
            onClick={() => setPurchaseType('petty')}
          >
            <Package size={14} /> Per Petty
          </button>
        </div>

        <div className="price-section">
          <span className="price">${price}</span>
          <span className="unit">/ {isPetty ? 'petty' : 'bottle'}</span>
          {isPetty && <div className="petty-info">({product.bottlesPerPetty} bottles/petty)</div>}
        </div>

        <div className="actions">
          <div className="quantity-control">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
          <button className="btn btn-primary add-to-cart-btn" onClick={handleAddToCart}>
            <ShoppingCart size={18} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
