import React, { useState, useEffect } from 'react';
import { getProducts, searchProducts } from '../services/api';

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleSearch = async () => {
    if (!search) { loadProducts(); return; }
    try {
      const res = await searchProducts(search);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };

  const getIcon = (name) => {
    if (!name) return '🌿';
    const n = name.toLowerCase();
    if (n.includes('tomato')) return '🍅';
    if (n.includes('potato')) return '🥔';
    if (n.includes('onion')) return '🧅';
    if (n.includes('apple')) return '🍎';
    if (n.includes('mango')) return '🥭';
    if (n.includes('banana')) return '🍌';
    if (n.includes('rice')) return '🌾';
    if (n.includes('milk')) return '🥛';
    if (n.includes('carrot')) return '🥕';
    if (n.includes('spinach')) return '🥬';
    return '🌿';
  };

  return (
    <div>
      <div className="page-header">
        <h1>🛒 Our Products</h1>
        <p style={{marginTop:'10px', opacity:'0.9'}}>
          Fresh from our farms to your home
        </p>
      </div>

      <div className="section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {loading ? (
          <p style={{textAlign:'center', fontSize:'20px'}}>
            Loading products...
          </p>
        ) : products.length === 0 ? (
          <p style={{textAlign:'center', fontSize:'20px', color:'#666'}}>
            No products found. Add products from admin!
          </p>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  {getIcon(product.name)}
                </div>
                <div className="product-info">
                  {product.organic && (
                    <span className="organic-badge">🌱 Organic</span>
                  )}
                  <div className="product-name">{product.name}</div>
                  <div className="product-price">₹{product.price}</div>
                  <div className="product-unit">per {product.unit}</div>
                  <button
                    className="btn-green"
                    style={{width:'100%'}}
                    onClick={() => addToCart(product)}>
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;