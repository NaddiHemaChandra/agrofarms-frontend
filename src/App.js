import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import ProtectedRoute from './ProtectedRoute';

const API = axios.create({ baseURL: 'http://localhost:8080/api' });
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ADMIN PAGE
function Admin() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState({
    name:'', description:'', price:'', stock:'', unit:'kg', organic:false
  });
  const [activeTab, setActiveTab] = useState('orders');
  const [message, setMessage] = useState('');

  useEffect(() => { loadAll(); }, []);

  const loadAll = async () => {
    try {
      const [ordersRes, productsRes] = await Promise.all([
        API.get('/orders/all'),
        API.get('/products')
      ]);
      setOrders(ordersRes.data);
      setProducts(productsRes.data);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const updateStatus = async (orderId, status) => {
    try {
      await API.put(`/orders/${orderId}/status?status=${status}`);
      setMessage(`Order #${orderId} updated to ${status}!`);
      loadAll();
    } catch (err) { alert('Failed to update status!'); }
  };

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await API.post('/products', {
        ...newProduct,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock),
        available: true,
        category: { id: 1 }
      });
      setMessage('Product added successfully!');
      setNewProduct({name:'', description:'', price:'', stock:'', unit:'kg', organic:false});
      loadAll();
    } catch (err) { alert('Failed to add product!'); }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      setMessage('Product deleted!');
      loadAll();
    } catch (err) { alert('Failed to delete!'); }
  };

  const getStatusStyle = (status) => {
    const styles = {
      PENDING: {background:'#fff3cd', color:'#856404'},
      CONFIRMED: {background:'#d1ecf1', color:'#0c5460'},
      PACKED: {background:'#e2d9f3', color:'#6f42c1'},
      SHIPPED: {background:'#cce5ff', color:'#004085'},
      DELIVERED: {background:'#d8f3dc', color:'#2d6a4f'},
      CANCELLED: {background:'#f8d7da', color:'#721c24'},
    };
    return styles[status] || styles.PENDING;
  };

  return (
    <div>
      <div style={{background:'linear-gradient(135deg, #1b4332, #2d6a4f)', color:'white', padding:'40px', textAlign:'center'}}>
        <h1 style={{fontSize:'36px', fontWeight:'bold'}}>⚙️ Admin Panel</h1>
        <p style={{opacity:'0.9', marginTop:'10px'}}>Manage orders and products</p>
      </div>

      {message && (
        <div style={{background:'#d8f3dc', color:'#2d6a4f', padding:'12px', textAlign:'center', fontWeight:'bold'}}>
          ✅ {message}
        </div>
      )}

      <div style={{display:'flex', justifyContent:'center', gap:'20px', padding:'20px', background:'white', boxShadow:'0 2px 10px rgba(0,0,0,0.1)'}}>
        {[
          {key:'orders', label:'📦 Orders'},
          {key:'products', label:'🌿 Products'},
          {key:'addProduct', label:'➕ Add Product'},
        ].map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
            background: activeTab === tab.key ? '#2d6a4f' : '#f0f7f0',
            color: activeTab === tab.key ? 'white' : '#2d6a4f',
            padding:'10px 24px', border:'none', borderRadius:'20px',
            cursor:'pointer', fontWeight:'bold', fontSize:'16px'
          }}>{tab.label}</button>
        ))}
      </div>

      <div style={{maxWidth:'1200px', margin:'40px auto', padding:'0 20px'}}>

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div>
            <h2 style={{color:'#2d6a4f', marginBottom:'20px', fontSize:'24px'}}>
              📦 All Orders ({orders.length})
            </h2>
            {loading ? (
              <p style={{textAlign:'center'}}>Loading...</p>
            ) : orders.length === 0 ? (
              <div style={{textAlign:'center', padding:'60px'}}>
                <div style={{fontSize:'80px'}}>📦</div>
                <h2 style={{color:'#2d6a4f'}}>No orders yet!</h2>
              </div>
            ) : orders.map(order => (
              <div key={order.id} style={{
                background:'white', borderRadius:'16px', padding:'24px',
                marginBottom:'20px', boxShadow:'0 4px 15px rgba(0,0,0,0.08)'
              }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px', flexWrap:'wrap', gap:'12px'}}>
                  <div>
                    <div style={{fontSize:'20px', fontWeight:'bold'}}>Order #{order.id}</div>
                    <div style={{color:'#666', fontSize:'14px'}}>
                      {new Date(order.orderDate).toLocaleString()}
                    </div>
                  </div>
                  <span style={{...getStatusStyle(order.status), padding:'6px 16px', borderRadius:'20px', fontSize:'14px', fontWeight:'bold'}}>
                    {order.status}
                  </span>
                </div>

                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'16px'}}>
                  <div style={{background:'#f0f7f0', padding:'12px', borderRadius:'10px'}}>
                    <div style={{fontWeight:'bold', color:'#2d6a4f'}}>👤 Customer</div>
                    <div>{order.user?.name}</div>
                    <div style={{color:'#666'}}>{order.user?.email}</div>
                  </div>
                  <div style={{background:'#f0f7f0', padding:'12px', borderRadius:'10px'}}>
                    <div style={{fontWeight:'bold', color:'#2d6a4f'}}>📍 Delivery</div>
                    <div>{order.deliveryAddress}</div>
                    <div style={{color:'#666'}}>📞 {order.phone}</div>
                  </div>
                </div>

                <div style={{fontSize:'20px', fontWeight:'bold', color:'#2d6a4f', marginBottom:'16px'}}>
                  💰 Total: ₹{order.totalAmount}
                </div>

                <div style={{display:'flex', gap:'8px', flexWrap:'wrap'}}>
                  <span style={{fontWeight:'bold', color:'#444', lineHeight:'32px'}}>Update:</span>
                  {['CONFIRMED','PACKED','SHIPPED','DELIVERED','CANCELLED'].map(status => (
                    <button key={status} onClick={() => updateStatus(order.id, status)} style={{
                      background: order.status === status ? '#2d6a4f' : '#f0f7f0',
                      color: order.status === status ? 'white' : '#2d6a4f',
                      border:'1px solid #2d6a4f', padding:'6px 14px',
                      borderRadius:'20px', cursor:'pointer', fontSize:'13px', fontWeight:'bold'
                    }}>{status}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div>
            <h2 style={{color:'#2d6a4f', marginBottom:'20px', fontSize:'24px'}}>
              🌿 All Products ({products.length})
            </h2>
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'20px'}}>
              {products.map(product => (
                <div key={product.id} style={{
                  background:'white', borderRadius:'16px', padding:'20px',
                  boxShadow:'0 4px 15px rgba(0,0,0,0.08)'
                }}>
                  <div style={{fontSize:'18px', fontWeight:'bold', marginBottom:'8px'}}>{product.name}</div>
                  <div style={{color:'#2d6a4f', fontSize:'20px', fontWeight:'bold'}}>₹{product.price}</div>
                  <div style={{color:'#666', marginBottom:'8px'}}>Stock: {product.stock} {product.unit}</div>
                  {product.organic && (
                    <span style={{background:'#d8f3dc', color:'#2d6a4f', padding:'4px 12px', borderRadius:'20px', fontSize:'12px', fontWeight:'bold'}}>
                      🌱 Organic
                    </span>
                  )}
                  <button onClick={() => deleteProduct(product.id)} style={{
                    marginTop:'12px', width:'100%', background:'#e74c3c',
                    color:'white', border:'none', padding:'10px',
                    borderRadius:'8px', cursor:'pointer', fontWeight:'bold'
                  }}>🗑️ Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADD PRODUCT TAB */}
        {activeTab === 'addProduct' && (
          <div style={{maxWidth:'500px', margin:'0 auto', background:'white', padding:'40px', borderRadius:'20px', boxShadow:'0 4px 20px rgba(0,0,0,0.1)'}}>
            <h2 style={{color:'#2d6a4f', marginBottom:'30px', fontSize:'24px', textAlign:'center'}}>
              ➕ Add New Product
            </h2>
            <form onSubmit={addProduct}>
              {[
                {label:'Product Name', field:'name', type:'text'},
                {label:'Description', field:'description', type:'text'},
                {label:'Price (₹)', field:'price', type:'number'},
                {label:'Stock', field:'stock', type:'number'},
              ].map(({label, field, type}) => (
                <div key={field} style={{marginBottom:'20px'}}>
                  <label style={{display:'block', marginBottom:'8px', fontWeight:'500', color:'#444'}}>{label}</label>
                  <input type={type} placeholder={`Enter ${label.toLowerCase()}`}
                    value={newProduct[field]}
                    onChange={e => setNewProduct({...newProduct, [field]: e.target.value})}
                    required
                    style={{width:'100%', padding:'12px', border:'2px solid #e0e0e0', borderRadius:'10px', fontSize:'16px', outline:'none', boxSizing:'border-box'}}
                  />
                </div>
              ))}
              <div style={{marginBottom:'20px'}}>
                <label style={{display:'block', marginBottom:'8px', fontWeight:'500', color:'#444'}}>Unit</label>
                <select value={newProduct.unit}
                  onChange={e => setNewProduct({...newProduct, unit: e.target.value})}
                  style={{width:'100%', padding:'12px', border:'2px solid #e0e0e0', borderRadius:'10px', fontSize:'16px', outline:'none'}}>
                  <option value="kg">kg</option>
                  <option value="litre">litre</option>
                  <option value="piece">piece</option>
                  <option value="dozen">dozen</option>
                  <option value="gram">gram</option>
                  <option value="packet">packet</option>
                </select>
              </div>
              <div style={{marginBottom:'20px', display:'flex', alignItems:'center', gap:'10px'}}>
                <input type="checkbox" id="organic"
                  checked={newProduct.organic}
                  onChange={e => setNewProduct({...newProduct, organic: e.target.checked})}
                  style={{width:'20px', height:'20px'}}
                />
                <label htmlFor="organic" style={{fontWeight:'500', color:'#444', fontSize:'16px'}}>
                  🌱 Organic Product
                </label>
              </div>
              <button type="submit" style={{
                width:'100%', background:'#2d6a4f', color:'white', padding:'14px',
                border:'none', borderRadius:'10px', fontSize:'18px', fontWeight:'bold', cursor:'pointer'
              }}>Add Product 🌿</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

// NAVBAR
function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  };

  return (
    <nav style={{
      background:'#2d6a4f', padding:'15px 40px',
      display:'flex', justifyContent:'space-between',
      alignItems:'center', boxShadow:'0 2px 10px rgba(0,0,0,0.2)'
    }}>
      <Link to="/" style={{fontSize:'24px', fontWeight:'bold', color:'#d8f3dc', textDecoration:'none'}}>
        🌾 Agro Farms
      </Link>
      <div style={{display:'flex', alignItems:'center', gap:'20px'}}>
        <Link to="/" style={{color:'white', textDecoration:'none'}}>Home</Link>
        <Link to="/products" style={{color:'white', textDecoration:'none'}}>Products</Link>
        {user ? (
          <>
            <Link to="/cart" style={{color:'white', textDecoration:'none'}}>🛒 Cart</Link>
            <Link to="/orders" style={{color:'white', textDecoration:'none'}}>My Orders</Link>
            {user.role === 'ADMIN' && (
              <Link to="/admin" style={{color:'#d8f3dc', textDecoration:'none', fontWeight:'bold'}}>⚙️ Admin</Link>
            )}
            <span style={{color:'#d8f3dc'}}>Hi, {user.name}</span>
            <button onClick={handleLogout} style={{
              background:'#d8f3dc', color:'#2d6a4f', border:'none',
              padding:'8px 16px', borderRadius:'20px', cursor:'pointer', fontWeight:'bold'
            }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{color:'white', textDecoration:'none'}}>Login</Link>
            <Link to="/register" style={{
              background:'#d8f3dc', color:'#2d6a4f', padding:'8px 16px',
              borderRadius:'20px', textDecoration:'none', fontWeight:'bold'
            }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/cart" element={
    <ProtectedRoute>
      <Cart />
    </ProtectedRoute>
  } />
  <Route path="/orders" element={
    <ProtectedRoute>
      <Orders />
    </ProtectedRoute>
  } />
  <Route path="/admin" element={
    <ProtectedRoute adminOnly={true}>
      <Admin />
    </ProtectedRoute>
  } />
</Routes>
  );
}

export default App;