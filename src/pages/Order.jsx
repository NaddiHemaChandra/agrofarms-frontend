import React, { useState, useEffect } from 'react';
import { getUserOrders } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) { navigate('/login'); return; }
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await getUserOrders(1);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'PENDING': return 'status-pending';
      case 'CONFIRMED': return 'status-confirmed';
      case 'DELIVERED': return 'status-delivered';
      case 'CANCELLED': return 'status-cancelled';
      default: return 'status-pending';
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>📦 My Orders</h1>
      </div>
      <div className="cart-container">
        {loading ? (
          <p style={{textAlign:'center', fontSize:'20px'}}>
            Loading orders...
          </p>
        ) : orders.length === 0 ? (
          <div style={{textAlign:'center', padding:'60px'}}>
            <div style={{fontSize:'80px'}}>📦</div>
            <h2 style={{color:'#2d6a4f', marginTop:'20px'}}>
              No orders yet!
            </h2>
            <button
              className="btn-green"
              style={{marginTop:'20px'}}
              onClick={() => navigate('/products')}>
              Start Shopping
            </button>
          </div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="order-card">
              <div style={{
                display:'flex',
                justifyContent:'space-between',
                alignItems:'center',
                marginBottom:'16px'
              }}>
                <div>
                  <div style={{fontSize:'18px', fontWeight:'bold'}}>
                    Order #{order.id}
                  </div>
                  <div style={{color:'#666', fontSize:'14px'}}>
                    {new Date(order.orderDate).toLocaleDateString()}
                  </div>
                </div>
                <span className={`order-status ${getStatusClass(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <div style={{color:'#666', marginBottom:'8px'}}>
                📍 {order.deliveryAddress}
              </div>
              <div style={{
                fontSize:'20px',
                fontWeight:'bold',
                color:'#2d6a4f'
              }}>
                Total: ₹{order.totalAmount}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;