import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [restaurantRes, menuRes, reviewsRes] = await Promise.all([
          api.get(`/restaurants/${id}`),
          api.get(`/menu/${id}`),
          api.get(`/reviews/${id}`),
        ]);
        setRestaurant(restaurantRes.data);
        setMenuItems(menuRes.data);
        setReviews(reviewsRes.data);
      } catch (err) {
        setError('Failed to load restaurant details');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p className="page empty-state">Loading...</p>;
  if (error) return <p className="page form-error">{error}</p>;
  if (!restaurant) return null;

  return (
    <div className="page">
      <p className="eyebrow">{restaurant.cuisine.join(' · ')}</p>
      <h1>{restaurant.name}</h1>
      <p className="restaurant-card__meta">{restaurant.description}</p>
      <p className="restaurant-card__meta">⭐ {restaurant.rating.toFixed(1)} · {restaurant.address}</p>

      <h2 style={{ marginTop: '2rem' }}>Menu</h2>
      {menuItems.length === 0 ? (
        <p className="empty-state">No menu items yet.</p>
      ) : (
        <div>
          {menuItems.map((item) => (
            <div key={item._id} className="menu-item">
              <div>
                <h4>{item.name}</h4>
                <p>{item.description}</p>
                <p className="menu-item__price">₹{item.price}</p>
              </div>
              <button
                onClick={() => addToCart(item, restaurant._id)}
                disabled={!item.isAvailable}
                className="btn btn--ghost"
              >
                {item.isAvailable ? 'Add' : 'Unavailable'}
              </button>
            </div>
          ))}
        </div>
      )}

      <h2 style={{ marginTop: '2rem' }}>Reviews ({reviews.length})</h2>
      {reviews.length === 0 ? (
        <p className="empty-state">No reviews yet.</p>
      ) : (
        <div>
          {reviews.map((review) => (
            <div key={review._id} className="review">
              <p className="review__stars">
                {'⭐'.repeat(review.rating)} <span className="review__author">— {review.user?.name || 'Anonymous'}</span>
              </p>
              {review.comment && <p>{review.comment}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantDetail;