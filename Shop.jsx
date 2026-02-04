import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Filter, SlidersHorizontal } from 'lucide-react';

const mockProducts = [
    { id: '1', name: 'Premium Men Jacket', price: 1500, category: 'Jacket', color: '#1e293b' },
    { id: '2', name: 'Vintage Summer Shirt', price: 850, category: 'Shirt', color: '#cbd5e1' },
    { id: '3', name: 'Classic Leather Boots', price: 3200, category: 'Shoes', color: '#451a03' },
    { id: '4', name: 'Designer Silk Scarf', price: 1200, category: 'Accessories', color: '#fca5a5' },
    { id: '5', name: 'Modern Fit Trousers', price: 1800, category: 'Pants', color: '#334155' },
    { id: '6', name: 'Casual Denim Jacket', price: 2100, category: 'Jacket', color: '#60a5fa' },
    { id: '7', name: 'Graphic Print Tee', price: 600, category: 'Shirt', color: '#f1f5f9' },
    { id: '8', name: 'Elegant Evening Gown', price: 4500, category: 'Women', color: '#111827' },
];

const Shop = () => {
    const [filter, setFilter] = useState('All');

    const filteredProducts = filter === 'All'
        ? mockProducts
        : mockProducts.filter(p => p.category === filter);

    const categories = ['All', 'Jacket', 'Shirt', 'Shoes', 'Pants', 'Women'];

    return (
        <div className="shop-page container">
            <header className="shop-header">
                <h1>All Collections</h1>
                <div className="shop-controls">
                    <div className="category-filters">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                                onClick={() => setFilter(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <button className="btn-icon">
                        <SlidersHorizontal size={20} />
                        Filters
                    </button>
                </div>
            </header>

            <div className="product-grid">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            <style jsx>{`
        .shop-page {
          padding: 60px 0;
        }
        .shop-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
        }
        .shop-header h1 {
          font-size: 2rem;
          font-weight: 800;
        }
        .shop-controls {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .category-filters {
          display: flex;
          gap: 1rem;
        }
        .filter-btn {
          background: transparent;
          color: var(--text-muted);
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 20px;
          transition: all 0.2s;
        }
        .filter-btn.active {
          background: var(--primary);
          color: white;
        }
        .btn-icon {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: white;
          border: 1px solid var(--border);
          padding: 8px 16px;
          border-radius: 8px;
          font-weight: 500;
        }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
        }
        @media (max-width: 768px) {
          .shop-header { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
          .category-filters { overflow-x: auto; width: 100%; padding-bottom: 10px; }
        }
      `}</style>
        </div>
    );
};

export default Shop;
