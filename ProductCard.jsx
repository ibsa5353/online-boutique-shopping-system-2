import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card card">
            <div className="product-image">
                {/* Replace with actual image in real app */}
                <div className="placeholder-img" style={{ background: product.color || '#eee' }}></div>
                <div className="product-overlay">
                    <Link to={`/product/${product.id}`} className="view-btn"><Eye size={20} /></Link>
                </div>
            </div>
            <div className="product-info">
                <span className="category">{product.category}</span>
                <h3>{product.name}</h3>
                <div className="price-row">
                    <span className="price">{product.price.toLocaleString()} ETB</span>
                    <button className="add-cart-btn"><ShoppingCart size={18} /></button>
                </div>
            </div>
            <style jsx>{`
        .product-card {
          position: relative;
        }
        .product-image {
          position: relative;
          height: 280px;
          overflow: hidden;
        }
        .placeholder-img {
          width: 100%;
          height: 100%;
        }
        .product-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.2);
          display: flex;
          justify-content: center;
          align-items: center;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .product-card:hover .product-overlay {
          opacity: 1;
        }
        .view-btn {
          background: white;
          color: black;
          padding: 10px;
          border-radius: 50%;
          display: flex;
          transform: translateY(20px);
          transition: transform 0.3s;
        }
        .product-card:hover .view-btn {
          transform: translateY(0);
        }
        .product-info {
          padding: 1.25rem;
        }
        .category {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }
        .product-info h3 {
          font-size: 1.1rem;
          margin: 0.5rem 0;
          font-weight: 600;
        }
        .price-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1rem;
        }
        .price {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary);
        }
        .add-cart-btn {
          background: #f1f5f9;
          color: #0f172a;
          padding: 8px;
          border-radius: 8px;
          transition: all 0.2s;
        }
        .add-cart-btn:hover {
          background: var(--primary);
          color: white;
        }
      `}</style>
        </div>
    );
};

export default ProductCard;
