import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    EDESSA<span>BOUTIQUE</span>
                </Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/categories">Categories</Link>
                </div>
                <div className="nav-actions">
                    <div className="search-bar">
                        <Search size={18} />
                        <input type="text" placeholder="Search clothes..." />
                    </div>
                    <Link to="/cart" className="action-btn">
                        <ShoppingCart size={22} />
                        <span className="badge">0</span>
                    </Link>
                    <Link to="/login" className="action-btn">
                        <User size={22} />
                    </Link>
                    <button className="menu-btn mobile-only">
                        <Menu size={24} />
                    </button>
                </div>
            </div>
            <style jsx>{`
        .navbar {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 1000;
          height: 80px;
          display: flex;
          align-items: center;
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -1px;
        }
        .logo span {
          color: var(--primary);
        }
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        .nav-links a {
          font-weight: 500;
          color: var(--text-muted);
          transition: color 0.2s;
        }
        .nav-links a:hover {
          color: var(--primary);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .search-bar {
          display: flex;
          align-items: center;
          background: #f1f5f9;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          gap: 0.5rem;
        }
        .search-bar input {
          background: transparent;
          border: none;
          outline: none;
          width: 150px;
        }
        .action-btn {
          position: relative;
          color: var(--foreground);
        }
        .badge {
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--primary);
          color: white;
          font-size: 0.7rem;
          padding: 2px 6px;
          border-radius: 10px;
        }
        @media (max-width: 768px) {
          .nav-links, .search-bar {
            display: none;
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
