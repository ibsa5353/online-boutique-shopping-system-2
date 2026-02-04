import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';

const Cart = () => {
    const items = [
        { id: '1', name: 'Premium Men Jacket', price: 1500, qty: 1, size: 'M' },
        { id: '3', name: 'Classic Leather Boots', price: 3200, qty: 1, size: '42' }
    ];

    const subtotal = items.reduce((acc, item) => acc + (item.price * item.qty), 0);

    return (
        <div className="cart-page container">
            <h1>Your Shopping Cart</h1>
            <div className="cart-layout">
                <div className="cart-items">
                    {items.length > 0 ? (
                        items.map(item => (
                            <div key={item.id} className="cart-item card">
                                <div className="item-img"></div>
                                <div className="item-details">
                                    <h3>{item.name}</h3>
                                    <p>Size: {item.size}</p>
                                    <div className="item-price">{item.price.toLocaleString()} ETB</div>
                                </div>
                                <div className="item-qty">
                                    <button>-</button>
                                    <span>{item.qty}</span>
                                    <button>+</button>
                                </div>
                                <button className="remove-btn"><Trash2 size={20} /></button>
                            </div>
                        ))
                    ) : (
                        <div className="empty-cart">
                            <p>Your cart is empty</p>
                            <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
                        </div>
                    )}
                </div>

                <div className="cart-summary card">
                    <h3>Summary</h3>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>{subtotal.toLocaleString()} ETB</span>
                    </div>
                    <div className="summary-row">
                        <span>Estimated Shipping</span>
                        <span>150 ETB</span>
                    </div>
                    <div className="summary-total">
                        <span>Total</span>
                        <span>{(subtotal + 150).toLocaleString()} ETB</span>
                    </div>
                    <Link to="/checkout" className="btn btn-primary checkout-btn">
                        Checkout <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                    </Link>
                </div>
            </div>

            <style jsx>{`
                .cart-page {
                    padding: 60px 0;
                }
                .cart-page h1 {
                    margin-bottom: 3rem;
                    font-size: 2.5rem;
                    font-weight: 800;
                }
                .cart-layout {
                    display: grid;
                    grid-template-columns: 1fr 380px;
                    gap: 3rem;
                }
                .cart-item {
                    display: grid;
                    grid-template-columns: 120px 1fr auto auto;
                    align-items: center;
                    gap: 2rem;
                    padding: 1.5rem;
                    margin-bottom: 1.5rem;
                }
                .item-img {
                    height: 120px;
                    background: #f1f5f9;
                    border-radius: 12px;
                }
                .item-details h3 {
                    font-size: 1.1rem;
                    margin-bottom: 0.5rem;
                }
                .item-details p {
                    color: var(--text-muted);
                    font-size: 0.9rem;
                    margin-bottom: 0.5rem;
                }
                .item-price {
                    font-weight: 700;
                    color: var(--primary);
                }
                .item-qty {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    border: 1px solid var(--border);
                    border-radius: 6px;
                    padding: 4px;
                }
                .item-qty button {
                    background: transparent;
                    width: 30px;
                    height: 30px;
                    font-size: 1.2rem;
                }
                .remove-btn {
                    color: #ef4444;
                    background: transparent;
                }
                .cart-summary {
                    padding: 2.5rem;
                    height: fit-content;
                }
                .summary-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1.25rem;
                }
                .summary-total {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 1.5rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid var(--border);
                    font-weight: 800;
                    font-size: 1.25rem;
                }
                .checkout-btn {
                    width: 100%;
                    margin-top: 2rem;
                    height: 56px;
                }
                @media (max-width: 992px) {
                    .cart-layout { grid-template-columns: 1fr; }
                    .cart-item { grid-template-columns: 100px 1fr; }
                    .item-qty, .remove-btn { grid-column: 2; margin-top: 1rem; }
                }
            `}</style>
        </div>
    );
};

export default Cart;
