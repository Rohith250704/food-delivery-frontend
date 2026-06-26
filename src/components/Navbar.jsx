import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__brand">
        Spice<span>Route</span>
      </Link>

      <div className="navbar__links">
        {user ? (
          <>
            <span className="navbar__greeting">Hi, {user.name}</span>
            <Link to="/cart">
              Cart
              {totalItems > 0 && <span className="navbar__cart-count">{totalItems}</span>}
            </Link>
            <Link to="/my-orders">My Orders</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;