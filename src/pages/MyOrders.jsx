import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/orders/my-orders');
        setOrders(response.data);
      } catch (err) {
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p className="page empty-state">Loading orders...</p>;
  if (error) return <p className="page form-error">{error}</p>;

  return (
    <div className="page">
      <p className="eyebrow">Order history</p>
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p className="empty-state">You haven't placed any orders yet.</p>
      ) : (
        <div style={{ marginTop: '1.5rem' }}>
          {orders.map((order) => (
            <Link key={order._id} to={`/orders/${order._id}`} className="restaurant-card" style={{ display: 'block', marginBottom: '1rem' }}>
              <h3>{order.restaurant?.name || 'Restaurant'}</h3>
              <p className="restaurant-card__meta">Status: {order.status.replace(/_/g, ' ')}</p>
              <p className="price-tag">₹{order.totalAmount}</p>
              <p className="restaurant-card__meta">{new Date(order.createdAt).toLocaleDateString()}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;