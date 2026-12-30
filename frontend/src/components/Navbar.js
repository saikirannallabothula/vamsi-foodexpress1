import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav>
      <ul>
        <li>
          <Link to="/" className="nav-brand">Vamsi FoodExpress</Link>
        </li>
        <li className="nav-links">
          <Link to="/restaurants">Restaurants</Link>
          <Link to="/search">Search</Link>
          {user && <Link to="/cart">Cart</Link>}
          {user && <Link to="/profile">Profile</Link>}
        </li>
        <li className="nav-right">
          {user ? (
            <>
              <span>Welcome, {user.name}</span>
              <button onClick={handleLogout} className="button button-secondary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
