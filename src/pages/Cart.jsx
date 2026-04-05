import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../services/api';

function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user) setPhone('');
  }, []);

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const removeItem = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    const updated = cart.map(item =>
      item.id === id ? { ...item, quantity: qty } : item
    );
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const handleOrder = async () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) { navigate('/login'); return; }
    if (!address || !phone) {
      alert('Please enter address and phone!');
      return;
    }
    setLoading(true);
    try {
      const orderData = {
        deliveryAddress: address,
        phone: phone,
        items: cart.map(item => ({
          product: { id: item.id },
          quantity: item.quantity
        }))
      };
      await placeOrder(1, orderData);
      setSuccess('Order placed successfully! 🎉');
      localStorage.removeItem('cart');
      setCart([]);
      setTimeout(() => navigate('/orders'), 2000);
    } catch (err) {
      alert('Failed to place order!');
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="page-header">
        <h1>🛒 Your Cart</h1>
      </div>
      <div className="cart-container">
        {success && <div className="alert-success">{success}</div>}
        {cart.length === 0 ? (
          <div style={{textAlign:'center', padding:'60px'}}>
            <div style={{fontSize:'80px'}}>🛒</div>
            <h2 style={{color:'#2d6a4f', marginTop:'20px'}}>
              Your cart is empty!
            </h2>
            <button
              className="btn-green"
              style={{marginTop:'20px'}}
              onClick={() => navigate('/products')}>
              Shop Now
            </button>
          </div>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div>
                  <div style={{fontSize:'18px', fontWeight:'bold'}}>
                    {item.name}
                  </div>
                  <div style={{color:'#2d6a4f', fontSize:'16px'}}>
                    ₹{item.price} per {item.unit}
                  </div>
                </div>
                <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
                  <button
                    onClick={() => updateQty(item.id, item.quantity - 1)}
                    style={{
                      background:'#2d6a4f', color:'white',
                      border:'none', borderRadius:'50%',
                      width:'32px', height:'32px', cursor:'pointer',
                      fontSize:'18px'
                    }}>-</button>
                  <span style={{fontSize:'18px', fontWeight:'bold'}}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQty(item.id, item.quantity + 1)}
                    style={{
                      background:'#2d6a4f', color:'white',
                      border:'none', borderRadius:'50%',
                      width:'32px', height:'32px', cursor:'pointer',
                      fontSize:'18px'
                    }}>+</button>
                  <span style={{fontWeight:'bold', fontSize:'18px'}}>
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      background:'#e74c3c', color:'white',
                      border:'none', borderRadius:'8px',
                      padding:'8px 12px', cursor:'pointer'
                    }}>Remove</button>
                </div>
              </div>
            ))}

            <div className="cart-total">
              Total: ₹{getTotal().toFixed(2)}
            </div>

            <div style={{
              background:'white', borderRadius:'16px',
              padding:'24px', marginTop:'20px',
              boxShadow:'0 4px 15px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{color:'#2d6a4f', marginBottom:'20px'}}>
                Delivery Details
              </h3>
              <div className="form-group">
                <label>Delivery Address</label>
                <input
                  type="text"
                  placeholder="Enter your delivery address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <button
                className="form-submit"
                onClick={handleOrder}
                disabled={loading}>
                {loading ? 'Placing Order...' : 'Place Order 🌾'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;