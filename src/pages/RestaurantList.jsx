import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await api.get('/restaurants');
        setRestaurants(response.data);
      } catch (err) {
        setError('Failed to load restaurants');
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  if (loading) return <p className="page empty-state">Loading restaurants...</p>;
  if (error) return <p className="page form-error">{error}</p>;

  return (
    <div className="page">
      <p className="eyebrow">Now serving</p>
      <h1>Restaurants</h1>

      {restaurants.length === 0 ? (
        <p className="empty-state">No restaurants found.</p>
      ) : (
        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <Link key={restaurant._id} to={`/restaurants/${restaurant._id}`} className="restaurant-card">
              <h3>{restaurant.name}</h3>
              <p className="restaurant-card__meta">{restaurant.cuisine.join(', ')}</p>
              <p className="restaurant-card__meta">⭐ {restaurant.rating.toFixed(1)}</p>
              <span className={`status-dot ${!restaurant.isOpen ? 'status-dot--closed' : ''}`}>
                {restaurant.isOpen ? 'Open now' : 'Closed'}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantList;