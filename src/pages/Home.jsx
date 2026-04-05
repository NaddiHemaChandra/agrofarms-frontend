import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const categories = [
    { icon: '🥦', name: 'Vegetables' },
    { icon: '🍎', name: 'Fruits' },
    { icon: '🌾', name: 'Grains & Rice' },
    { icon: '🥛', name: 'Dairy' },
    { icon: '🧰', name: 'Agri Tools' },
    { icon: '👕', name: 'Organic Wear' },
    { icon: '🫙', name: 'Pickles' },
    { icon: '🌿', name: 'Powders' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        <h1>🌾 Fresh From Our Farm</h1>
        <p>Direct from farmers to your doorstep — fresh, organic and affordable!</p>
        <Link to="/products" className="btn-primary">
          Shop Now
        </Link>
      </div>

      {/* Categories Section */}
      <div className="section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {categories.map((cat, index) => (
            <Link to="/products" key={index} style={{textDecoration:'none'}}>
              <div className="category-card">
                <div className="category-icon">{cat.icon}</div>
                <div className="category-name">{cat.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="section" style={{background:'#d8f3dc'}}>
        <h2 className="section-title">Why Choose Agro Farms?</h2>
        <div className="categories-grid">
          <div className="category-card">
            <div className="category-icon">🌱</div>
            <div className="category-name">100% Organic</div>
            <p style={{color:'#666', marginTop:'8px', fontSize:'14px'}}>
              Grown without chemicals
            </p>
          </div>
          <div className="category-card">
            <div className="category-icon">🚚</div>
            <div className="category-name">Fast Delivery</div>
            <p style={{color:'#666', marginTop:'8px', fontSize:'14px'}}>
              Same day delivery
            </p>
          </div>
          <div className="category-card">
            <div className="category-icon">💰</div>
            <div className="category-name">Best Prices</div>
            <p style={{color:'#666', marginTop:'8px', fontSize:'14px'}}>
              Direct from farmer
            </p>
          </div>
          <div className="category-card">
            <div className="category-icon">⭐</div>
            <div className="category-name">Quality Assured</div>
            <p style={{color:'#666', marginTop:'8px', fontSize:'14px'}}>
              Fresh every day
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;