import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useNavigation } from '../context/NavigationContext'
import toggleMenuIcon from '../assets/toggle-menu.svg'
import './HeaderComponent.css'

const HeaderComponent = () => {
  const location = useLocation();
  const { handleNavigation } = useNavigation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const onNavigate = (path) => {
    handleNavigation(path);
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-content">
        <div 
          className="brand-name" 
          onClick={() => onNavigate('/home')}
        >
          Mathan Travels
        </div>
        
        <button 
          className="menu-toggle glass-effect"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <img 
            src={toggleMenuIcon} 
            alt="Menu" 
            className={`toggle-icon ${isMenuOpen ? 'active' : ''}`}
          />
        </button>
      </div>

      <nav 
        className={`nav-menu glass-effect ${isMenuOpen ? 'open' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setIsMenuOpen(false);
          }
        }}
      >
        <button 
          className="close-button glass-effect"
          onClick={toggleMenu}
          aria-label="Close menu"
        >
          <span className="close-icon">×</span>
        </button>
        <div className="menu-items">
          <button 
            className={location.pathname === '/home' ? 'active' : ''} 
            onClick={() => onNavigate('/home')}
          >
            Home
          </button>
          <button 
            className={location.pathname === '/about' ? 'active' : ''} 
            onClick={() => onNavigate('/about')}
          >
            About
          </button>
          <button 
            className={location.pathname === '/booking' ? 'active' : ''} 
            onClick={() => onNavigate('/booking')}
          >
            Booking
          </button>
          <button 
            className={location.pathname === '/client' ? 'active' : ''} 
            onClick={() => onNavigate('/client')}
          >
            Client
          </button>
          <button 
            className={location.pathname === '/contact' ? 'active' : ''} 
            onClick={() => onNavigate('/contact')}
          >
            Contact Us
          </button>
        </div>
      </nav>
    </header>
  )
}

export default HeaderComponent