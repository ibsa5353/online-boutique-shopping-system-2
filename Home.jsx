import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck } from 'lucide-react';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-grid">
                    <div className="hero-text">
                        <span className="badge-new">New Collection 2025</span>
                        <h1>Redefine Your Style With Premium Choice</h1>
                        <p>Experience the finest selection of clothes curated for your unique personality. Quality meets aesthetics in every stitch.</p>
                        <div className="hero-btns">
                            <Link to="/shop" className="btn btn-primary">Shop Now <ArrowRight size={18} style={{ marginLeft: '8px' }} /></Link>
                            <Link to="/categories" className="btn btn-outline" style={{ marginLeft: '1rem', border: '1px solid #ddd' }}>Explore Categories</Link>
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <h3>10k+</h3>
                                <p>Happy Customers</p>
                            </div>
                            <div className="stat">
                                <h3>5k+</h3>
                                <p>Premium Products</p>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image">
                        {/* Using a placeholder gradient for energy, will suggest user to add their own image */}
                        <div className="image-blob"></div>
                        <div className="image-overlay-card">
                            <Star className="star-icon" fill="#f59e0b" color="#f59e0b" />
                            <span>4.9 (2k Reviews)</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features container">
                <div className="feature-card">
                    <ShieldCheck size={32} color="#2563eb" />
                    <h3>Secure Payment</h3>
                    <p>Your transactions are safe with our encrypted payment systems.</p>
                </div>
                <div className="feature-card">
                    <Truck size={32} color="#2563eb" />
                    <h3>Fast Delivery</h3>
                    <p>We deliver across Ethiopia in record time. Just like Selam Bus speed!</p>
                </div>
                <div className="feature-card">
                    <Star size={32} color="#2563eb" />
                    <h3>Premium Quality</h3>
                    <p>Every product is hand-picked for the highest durability and style.</p>
                </div>
            </section>

            <style jsx>{`
        .home-page {
          overflow-x: hidden;
        }
        .hero {
          padding: 80px 0;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          min-height: 80vh;
          display: flex;
          align-items: center;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
        }
        .badge-new {
          background: #dbeafe;
          color: var(--primary);
          padding: 4px 12px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
          display: inline-block;
        }
        .hero-text h1 {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: #0f172a;
        }
        .hero-text p {
          font-size: 1.2rem;
          color: var(--text-muted);
          margin-bottom: 2.5rem;
          max-width: 500px;
        }
        .hero-stats {
          display: flex;
          gap: 3rem;
          margin-top: 3rem;
        }
        .stat h3 {
          font-size: 1.5rem;
          font-weight: 700;
        }
        .stat p {
          font-size: 0.9rem;
          margin-bottom: 0;
        }
        .hero-image {
          position: relative;
          height: 500px;
        }
        .image-blob {
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, var(--primary), #8b5cf6);
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          opacity: 0.1;
          animation: morph 8s ease-in-out infinite;
        }
        .image-overlay-card {
           position: absolute;
           bottom: 20px;
           left: -20px;
           background: white;
           padding: 1rem;
           border-radius: 12px;
           box-shadow: var(--shadow-lg);
           display: flex;
           align-items: center;
           gap: 0.75rem;
           font-weight: 600;
        }
        @keyframes morph {
          0% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
          50% { border-radius: 50% 50% 30% 70% / 50% 70% 30% 50%; }
          100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
        }
        .features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: -60px;
          margin-bottom: 80px;
        }
        .feature-card {
          background: white;
          padding: 2.5rem;
          border-radius: 16px;
          box-shadow: var(--shadow);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .feature-card h3 {
          font-size: 1.25rem;
          font-weight: 700;
        }
        @media (max-width: 992px) {
          .hero-grid { grid-template-columns: 1fr; text-align: center; gap: 2rem; }
          .hero-text h1 { font-size: 3rem; }
          .hero-text p { margin-left: auto; margin-right: auto; }
          .hero-stats { justify-content: center; }
          .features { grid-template-columns: 1fr; margin-top: 40px; }
        }
      `}</style>
        </div>
    );
};

export default Home;
