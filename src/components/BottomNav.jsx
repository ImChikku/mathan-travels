import React from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigation } from '../context/NavigationContext';
import './BottomNav.css';

const BottomNav = () => {
  const location = useLocation();
  const { currentPath, handleNavigation } = useNavigation();

  const navItems = [
    { path: '/home', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/booking', label: 'Book' },
    { path: '/client', label: 'Client' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="bottom-nav">
      <div className="nav-container glass-effect">
        {navItems.map(({ path, label }) => (
          <button
            key={path}
            className={`nav-item ${path === currentPath ? 'active' : ''}`}
            onClick={() => handleNavigation(path)}
          >
            <span className="label">{label}</span>
            <div 
              className={`active-highlight glass-highlight`} 
              style={{ 
                opacity: path === currentPath ? 1 : 0,
                transform: path === currentPath ? 'scale(1)' : 'scale(0.9)'
              }}
            />
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
