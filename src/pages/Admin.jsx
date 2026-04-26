import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Save, AlertCircle } from 'lucide-react';
import './Admin.css';

const Admin = () => {
  const { products, updateStock } = useAppContext();
  const [stocks, setStocks] = useState(
    products.reduce((acc, p) => ({ ...acc, [p.id]: p.stock }), {})
  );
  const [saved, setSaved] = useState(false);

  const handleStockChange = (id, value) => {
    setStocks(prev => ({ ...prev, [id]: parseInt(value) || 0 }));
    setSaved(false);
  };

  const handleSave = () => {
    Object.entries(stocks).forEach(([id, stock]) => {
      updateStock(parseInt(id), stock);
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="container admin-page">
      <div className="admin-header">
        <h1 className="page-title text-gradient">Admin Panel</h1>
        <p className="admin-subtitle">Manage product inventory and settings</p>
      </div>

      <div className="admin-panel glass">
        <div className="panel-header">
          <h2>Inventory Management</h2>
          <button className="btn btn-primary" onClick={handleSave}>
            <Save size={18} /> Save Changes
          </button>
        </div>

        {saved && (
          <div className="alert success-alert glass">
            Inventory updated successfully!
          </div>
        )}

        <div className="inventory-list">
          <div className="inventory-header">
            <div>Product</div>
            <div>Size</div>
            <div>Current Stock</div>
            <div>Update Stock</div>
          </div>
          
          {products.map(product => {
            const currentStock = stocks[product.id];
            const isLowStock = currentStock < 100;
            
            return (
              <div key={product.id} className="inventory-row">
                <div className="inv-product">
                  <img src={product.image} alt={product.name} />
                  <span>{product.name}</span>
                </div>
                <div>{product.size}</div>
                <div className={`stock-status ${isLowStock ? 'low-stock' : ''}`}>
                  {isLowStock && <AlertCircle size={14} />}
                  {currentStock} units
                </div>
                <div>
                  <input 
                    type="number" 
                    className="stock-input"
                    value={stocks[product.id]} 
                    onChange={(e) => handleStockChange(product.id, e.target.value)}
                    min="0"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Admin;
