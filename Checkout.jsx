import React, { useState } from 'react';
import { CreditCard, Wallet, Smartphone, ShieldCheck } from 'lucide-react';

const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [step, setStep] = useState(1);

    const cartSummary = {
        subtotal: 5800,
        shipping: 150,
        total: 5950
    };

    return (
        <div className="checkout-page container">
            <div className="checkout-grid">
                <div className="checkout-main">
                    <div className="steps-nav">
                        <div className={`step-item ${step >= 1 ? 'active' : ''}`}>1. Shipping</div>
                        <div className={`step-item ${step >= 2 ? 'active' : ''}`}>2. Payment</div>
                        <div className={`step-item ${step >= 3 ? 'active' : ''}`}>3. Review</div>
                    </div>

                    {step === 1 && (
                        <div className="checkout-section card">
                            <h2>Shipping Information</h2>
                            <form className="checkout-form">
                                <div className="form-row">
                                    <div className="input-group">
                                        <label>Full Name</label>
                                        <input type="text" placeholder="Abebe Balcha" />
                                    </div>
                                    <div className="input-group">
                                        <label>Phone Number</label>
                                        <input type="text" placeholder="+251 ..." />
                                    </div>
                                </div>
                                <div className="input-group">
                                    <label>City / Region</label>
                                    <select>
                                        <option>Addis Ababa</option>
                                        <option>Bahar Dar</option>
                                        <option>Mekelle</option>
                                        <option>Dire Dawa</option>
                                        <option>Gondar</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Detailed Address</label>
                                    <textarea placeholder="Sub-city, Woreda, House No..."></textarea>
                                </div>
                                <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>Continue to Payment</button>
                            </form>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="checkout-section card">
                            <h2>Choose Payment Method</h2>
                            <div className="payment-options">
                                <div
                                    className={`payment-card ${paymentMethod === 'card' ? 'selected' : ''}`}
                                    onClick={() => setPaymentMethod('card')}
                                >
                                    <CreditCard size={32} />
                                    <div className="payment-info">
                                        <h3>Credit / Debit Card</h3>
                                        <p>Secure global payments</p>
                                    </div>
                                    <div className="radio-circle"></div>
                                </div>
                                <div
                                    className={`payment-card ${paymentMethod === 'telebirr' ? 'selected' : ''}`}
                                    onClick={() => setPaymentMethod('telebirr')}
                                >
                                    <Smartphone size={32} />
                                    <div className="payment-info">
                                        <h3>Telebirr</h3>
                                        <p>Ethiopia's favorite mobile wallet</p>
                                    </div>
                                    <div className="radio-circle"></div>
                                </div>
                                <div
                                    className={`payment-card ${paymentMethod === 'cbe' ? 'selected' : ''}`}
                                    onClick={() => setPaymentMethod('cbe')}
                                >
                                    <Wallet size={32} />
                                    <div className="payment-info">
                                        <h3>CBE Birr</h3>
                                        <p>Direct bank transfer</p>
                                    </div>
                                    <div className="radio-circle"></div>
                                </div>
                            </div>

                            {paymentMethod === 'card' && (
                                <div className="card-details-form">
                                    <div className="input-group">
                                        <label>Card Number</label>
                                        <input type="text" placeholder="0000 0000 0000 0000" />
                                    </div>
                                    <div className="form-row">
                                        <div className="input-group">
                                            <label>Expiry Date</label>
                                            <input type="text" placeholder="MM/YY" />
                                        </div>
                                        <div className="input-group">
                                            <label>CVV</label>
                                            <input type="text" placeholder="123" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="actions">
                                <button className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                                <button className="btn btn-primary" onClick={() => setStep(3)}>Confirm & Pay</button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="checkout-section card text-center">
                            <div className="success-icon">
                                <ShieldCheck size={64} color="#10b981" />
                            </div>
                            <h2>Order Confirmed!</h2>
                            <p>Thank you for your purchase. Your order #EB2025-001 is being processed.</p>
                            <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>Return to Home</Link>
                        </div>
                    )}
                </div>

                <div className="checkout-sidebar">
                    <div className="order-summary card">
                        <h3>Order Summary</h3>
                        <div className="summary-list">
                            <div className="summary-item">
                                <span>Subtotal</span>
                                <span>{cartSummary.subtotal.toLocaleString()} ETB</span>
                            </div>
                            <div className="summary-item">
                                <span>Shipping</span>
                                <span>{cartSummary.shipping.toLocaleString()} ETB</span>
                            </div>
                            <div className="summary-total">
                                <span>Total</span>
                                <span>{cartSummary.total.toLocaleString()} ETB</span>
                            </div>
                        </div>
                        <div className="secure-badge">
                            <ShieldCheck size={16} /> 100% Secure Payment
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .checkout-page {
                    padding: 60px 0;
                }
                .checkout-grid {
                    display: grid;
                    grid-template-columns: 1fr 380px;
                    gap: 3rem;
                }
                .steps-nav {
                    display: flex;
                    gap: 2rem;
                    margin-bottom: 2rem;
                }
                .step-item {
                    font-weight: 600;
                    color: var(--text-muted);
                    padding-bottom: 0.5rem;
                    border-bottom: 2px solid transparent;
                }
                .step-item.active {
                    color: var(--primary);
                    border-bottom-color: var(--primary);
                }
                .checkout-section {
                    padding: 2.5rem;
                }
                .checkout-section h2 {
                    margin-bottom: 2rem;
                    font-size: 1.5rem;
                }
                .checkout-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                .checkout-form input, .checkout-form select, .checkout-form textarea {
                    width: 100%;
                    padding: 0.875rem;
                    border: 1px solid var(--border);
                    border-radius: 8px;
                    background: #f8fafc;
                }
                .payment-options {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    margin-bottom: 2rem;
                }
                .payment-card {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    padding: 1.5rem;
                    border: 1px solid var(--border);
                    border-radius: 12px;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .payment-card:hover {
                    border-color: var(--primary);
                }
                .payment-card.selected {
                    border-color: var(--primary);
                    background: #f0f7ff;
                }
                .payment-info h3 {
                    font-size: 1rem;
                    margin-bottom: 0.25rem;
                }
                .payment-info p {
                    font-size: 0.85rem;
                    color: var(--text-muted);
                }
                .radio-circle {
                    margin-left: auto;
                    width: 20px;
                    height: 20px;
                    border: 2px solid var(--border);
                    border-radius: 50%;
                }
                .payment-card.selected .radio-circle {
                    border-color: var(--primary);
                    background: var(--primary);
                    box-shadow: inset 0 0 0 4px #f0f7ff;
                }
                .actions {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 2rem;
                }
                .order-summary {
                    padding: 2rem;
                }
                .summary-list {
                    margin-top: 1.5rem;
                }
                .summary-item {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1rem;
                }
                .summary-total {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 1.5rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid var(--border);
                    font-weight: 700;
                    font-size: 1.25rem;
                }
                .secure-badge {
                    margin-top: 2rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    font-size: 0.85rem;
                    color: var(--text-muted);
                }
                .success-icon {
                    margin-bottom: 1.5rem;
                }
                .text-center { text-align: center; }
                @media (max-width: 992px) {
                    .checkout-grid { grid-template-columns: 1fr; }
                }
            `}</style>
        </div>
    );
};

export default Checkout;
