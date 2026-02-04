import React, { useState } from 'react';
import { ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const ProductDetails = () => {
    const [selectedSize, setSelectedSize] = useState('M');
    const [quantity, setQuantity] = useState(1);

    const product = {
        name: 'Premium Men Jacket',
        price: 1500,
        category: 'Jacket',
        description: 'This high-quality premium jacket is designed for both style and comfort. Made from breathable materials, it features a modern fit that suits any occasion. Perfect for the cool evenings in Addis.',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        stock: 5
    };

    return (
        <div className="product-details-page container">
            <div className="product-layout">
                <div className="product-gallery">
                    <div className="main-image"></div>
                    <div className="thumbnail-grid">
                        {[1, 2, 3, 4].map(i => <div key={i} className="thumb"></div>)}
                    </div>
                </div>

                <div className="product-info-section">
                    <span className="category-tag">{product.category}</span>
                    <h1>{product.name}</h1>
                    <div className="price-tag">{product.price.toLocaleString()} ETB</div>

                    <p className="description">{product.description}</p>

                    <div className="option-group">
                        <label>Select Size</label>
                        <div className="size-selector">
                            {product.sizes.map(size => (
                                <button
                                    key={size}
                                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="purchase-actions">
                        <div className="quantity-selector">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                            <span>{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)}>+</button>
                        </div>
                        <button className="btn btn-primary add-to-cart-btn">
                            <ShoppingCart size={20} /> Add to Cart
                        </button>
                        <button className="wishlist-btn"><Heart size={20} /></button>
                    </div>

                    <div className="trust-badges">
                        <div className="trust-item">
                            <Truck size={20} />
                            <span>Free Express Delivery</span>
                        </div>
                        <div className="trust-item">
                            <RotateCcw size={20} />
                            <span>30 Days Return</span>
                        </div>
                        <div className="trust-item">
                            <ShieldCheck size={20} />
                            <span>Authentic Product</span>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .product-details-page {
                    padding: 80px 0;
                }
                .product-layout {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 5rem;
                }
                .main-image {
                    height: 600px;
                    background: #e2e8f0;
                    border-radius: 20px;
                    margin-bottom: 1.5rem;
                }
                .thumbnail-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 1rem;
                }
                .thumb {
                    height: 120px;
                    background: #f1f5f9;
                    border-radius: 12px;
                }
                .category-tag {
                    color: var(--primary);
                    font-weight: 700;
                    text-transform: uppercase;
                    font-size: 0.85rem;
                }
                .product-info-section h1 {
                    font-size: 3rem;
                    font-weight: 800;
                    margin: 1rem 0;
                }
                .price-tag {
                    font-size: 2rem;
                    font-weight: 700;
                    color: #0f172a;
                    margin-bottom: 2rem;
                }
                .description {
                    font-size: 1.1rem;
                    color: var(--text-muted);
                    line-height: 1.7;
                    margin-bottom: 2.5rem;
                }
                .option-group {
                    margin-bottom: 2.5rem;
                }
                .option-group label {
                    display: block;
                    font-weight: 700;
                    margin-bottom: 1rem;
                }
                .size-selector {
                    display: flex;
                    gap: 1rem;
                }
                .size-btn {
                    width: 50px;
                    height: 50px;
                    border: 2px solid var(--border);
                    background: white;
                    border-radius: 8px;
                    font-weight: 700;
                    transition: all 0.2s;
                }
                .size-btn.active {
                    border-color: var(--primary);
                    color: var(--primary);
                    background: #f0f7ff;
                }
                .purchase-actions {
                    display: flex;
                    gap: 1.5rem;
                    margin-bottom: 3rem;
                }
                .quantity-selector {
                    display: flex;
                    align-items: center;
                    border: 2px solid var(--border);
                    border-radius: 8px;
                    overflow: hidden;
                }
                .quantity-selector button {
                    padding: 0 1rem;
                    font-size: 1.5rem;
                    background: white;
                }
                .quantity-selector span {
                    padding: 0 1.5rem;
                    font-weight: 700;
                }
                .add-to-cart-btn {
                    flex: 1;
                    height: 56px;
                    gap: 0.75rem;
                }
                .wishlist-btn {
                    width: 56px;
                    height: 56px;
                    border: 2px solid var(--border);
                    border-radius: 8px;
                    background: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .trust-badges {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.25rem;
                    padding-top: 2rem;
                    border-top: 1px solid var(--border);
                }
                .trust-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    font-weight: 500;
                    color: #475569;
                }
                @media (max-width: 992px) {
                    .product-layout { grid-template-columns: 1fr; gap: 3rem; }
                    .product-info-section h1 { font-size: 2.5rem; }
                    .main-image { height: 400px; }
                }
            `}</style>
        </div>
    );
};

export default ProductDetails;
