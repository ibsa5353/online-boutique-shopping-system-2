import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, Phone, MapPin } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', username: '', password: '', phone: '', address: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Registering:', formData);
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Create Account</h2>
                    <p>Join Edessa Boutique for premium shopping</p>
                </div>
                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-row">
                        <div className="input-group">
                            <label>First Name</label>
                            <input type="text" name="firstName" placeholder="John" onChange={handleChange} required />
                        </div>
                        <div className="input-group">
                            <label>Last Name</label>
                            <input type="text" name="lastName" placeholder="Doe" onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="input-group">
                        <label>Email Address</label>
                        <div className="input-with-icon">
                            <Mail size={18} />
                            <input type="email" name="email" placeholder="john@example.com" onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="input-group">
                        <label>Username</label>
                        <div className="input-with-icon">
                            <UserIcon size={18} />
                            <input type="text" name="username" placeholder="johndoe123" onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <div className="input-with-icon">
                            <Lock size={18} />
                            <input type="password" name="password" placeholder="••••••••" onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="input-group">
                        <label>Phone Number</label>
                        <div className="input-with-icon">
                            <Phone size={18} />
                            <input type="text" name="phone" placeholder="+251 ..." onChange={handleChange} />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary auth-btn">Create Account</button>
                </form>
                <div className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </div>
            </div>
            <style jsx>{`
                .auth-page {
                    min-height: calc(100vh - 80px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #f1f5f9;
                    padding: 2rem;
                }
                .auth-card {
                    background: white;
                    padding: 3rem;
                    border-radius: 20px;
                    box-shadow: var(--shadow-lg);
                    width: 100%;
                    max-width: 500px;
                }
                .auth-header {
                    text-align: center;
                    margin-bottom: 2.5rem;
                }
                .auth-header h2 {
                    font-size: 1.8rem;
                    font-weight: 800;
                    margin-bottom: 0.5rem;
                }
                .auth-header p {
                    color: var(--text-muted);
                }
                .auth-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }
                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1rem;
                }
                .input-group label {
                    display: block;
                    font-size: 0.875rem;
                    font-weight: 600;
                    margin-bottom: 0.5rem;
                    color: #475569;
                }
                .input-with-icon {
                    display: flex;
                    align-items: center;
                    background: #f8fafc;
                    border: 1px solid var(--border);
                    border-radius: 8px;
                    padding: 0 1rem;
                    transition: border-color 0.2s;
                }
                .input-with-icon:focus-within {
                    border-color: var(--primary);
                }
                .input-with-icon input {
                    background: transparent;
                    border: none;
                    outline: none;
                    width: 100%;
                    padding: 0.75rem 0.5rem;
                    font-size: 1rem;
                }
                .auth-btn {
                    width: 100%;
                    margin-top: 1rem;
                }
                .auth-footer {
                    text-align: center;
                    margin-top: 2rem;
                    font-size: 0.95rem;
                    color: var(--text-muted);
                }
                .auth-footer a {
                    color: var(--primary);
                    font-weight: 600;
                }
            `}</style>
        </div>
    );
};

export default Register;
