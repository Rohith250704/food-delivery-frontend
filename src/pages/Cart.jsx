import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../api/axios';
import { useState } from 'react';

const Cart = () => {
  const { cartItems, restaurantId, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      setError('Please enter a delivery address');
      return;
    }

    try {
      const orderItems = cartItems.map((item) => ({
        menuItem: item.menuItem._id,
        quantity: item.quantity,
      }));

      const response = await api.post('/orders', {
        restaurantId,
        items: orderItems,
        deliveryAddress: address,
      });

      clearCart();
      navigate(`/orders/${response.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    }
  };

  if (cartItems.length === 0) {
    return <p className="page empty-state">Your cart is empty.</p>;
  }

  return (
    <div className="page page--narrow">
      <p className="eyebrow">Checkout</p>
      <h1>Your Cart</h1>

      {cartItems.map((item) => (
        <div key={item.menuItem._id} className="cart-line">
          <div>
            <p style={{ margin: 0 }}>{item.menuItem.name}</p>
            <p className="price-tag" style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)' }}>
              ₹{item.menuItem.price} each
            </p>
          </div>
          <div className="qty-control">
            <button onClick={() => updateQuantity(item.menuItem._id, item.quantity - 1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.menuItem._id, item.quantity + 1)}>+</button>
            <button className="btn btn--ghost" onClick={() => removeFromCart(item.menuItem._id)}>Remove</button>
          </div>
        </div>
      ))}

      <div className="cart-total">
        <span>Total</span>
        <span>₹{getTotalPrice()}</span>
      </div>

      <div className="field" style={{ marginTop: '1.5rem' }}>
        <label>Delivery Address</label>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} rows={3} />
      </div>

      {error && <p className="form-error">{error}</p>}

      <button onClick={handlePlaceOrder} className="btn btn--full">
        Place Order
      </button>
    </div>
  );
};

export default Cart;