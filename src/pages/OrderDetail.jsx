import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import OrderTracker from '../components/OrderTracker';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await api.get(`/orders/${id}`);
        setOrder(response.data);
      } catch (err) {
        setError('Failed to load order');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setReviewError('');

    try {
      await api.post('/reviews', {
        orderId: order._id,
        rating,
        comment,
      });
      setReviewSubmitted(true);
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) return <p className="page empty-state">Loading...</p>;
  if (error) return <p className="page form-error">{error}</p>;
  if (!order) return null;

  return (
    <div className="page page--narrow">
      <p className="eyebrow">Order #{order._id.slice(-6)}</p>
      <h1>{order.restaurant?.name}</h1>

      <OrderTracker status={order.status} />

      <p className="restaurant-card__meta"><strong>Delivery Address:</strong> {order.deliveryAddress}</p>

      <h3 style={{ marginTop: '1.5rem' }}>Items</h3>
      {order.items.map((item, index) => (
        <div key={index} className="cart-line">
          <span>{item.menuItem?.name || 'Item'} x {item.quantity}</span>
          <span className="price-tag">₹{item.price * item.quantity}</span>
        </div>
      ))}

      <div className="cart-total">
        <span>Total</span>
        <span>₹{order.totalAmount}</span>
      </div>

      {order.status === 'delivered' && !reviewSubmitted && (
        <div className="form-card" style={{ marginTop: '2rem' }}>
          <h3>Leave a Review</h3>
          <form onSubmit={handleSubmitReview}>
            <div className="field">
              <label>Rating</label>
              <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
                <option value={4}>⭐⭐⭐⭐ (4)</option>
                <option value={3}>⭐⭐⭐ (3)</option>
                <option value={2}>⭐⭐ (2)</option>
                <option value={1}>⭐ (1)</option>
              </select>
            </div>
            <div className="field">
              <label>Comment</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                placeholder="How was your experience?"
              />
            </div>
            {reviewError && <p className="form-error">{reviewError}</p>}
            <button type="submit" className="btn btn--full">Submit Review</button>
          </form>
        </div>
      )}

      {reviewSubmitted && (
        <div className="toast-success">Thanks for your review!</div>
      )}
    </div>
  );
};

export default OrderDetail;