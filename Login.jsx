import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, User as UserIcon } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Logging in:', formData);
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Welcome Back</h2>
                    <p>Enter your credentials to access your account</p>
                </div>
                <form onSubmit={handleSubmit} className="auth-form">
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
                    <div className="forgot-pwd">
                        <Link to="/forgot-password">Forgot password?</Link>
                    </div>
                    <button type="submit" className="btn btn-primary auth-btn">Login</button>
                </form>
                <div className="auth-footer">
                    Don't have an account? <Link to="/register">Sign up</Link>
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
                    max-width: 450px;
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
                    gap: 1.5rem;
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
                .forgot-pwd {
                    text-align: right;
                    font-size: 0.875rem;
                }
                .forgot-pwd a {
                    color: var(--primary);
                    font-weight: 600;
                }
                .auth-btn {
                    width: 100%;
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

export default Login;
