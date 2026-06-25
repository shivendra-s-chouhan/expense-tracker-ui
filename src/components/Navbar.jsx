import { useState } from "react";
import { useAuth } from '../hooks/AuthContext';
import './Navbar.css';

export function Navbar() {
  const { userProfile, logoutUser } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (!userProfile) return <nav className="navbar"> Loading App..</nav>;

  const displayName = userProfile.username || userProfile.name || userProfile.email || 'Account';

  return (
    <nav className="navbar">
      <div className="navbar-menu">
        <button
          className="navbar-trigger"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          {displayName}
        </button>
        {dropdownOpen && (
          <div className="navbar-dropdown">
            <a href="/profile">My Profile</a>
            <button
              className="navbar-logout"
              onClick={logoutUser}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  )


}