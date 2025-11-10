// src/components/Landing.jsx
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigation } from '../context/NavigationContext';
import './Landing.css';
import SvgAnimation from './SvgAnimation';

const sections = [
  {
    id: 'home',
    path: '/home',
    title: 'Welcome to Mathan Travels',
    content: (
      <div className="section-content">
        <h1>Your Journey Begins Here</h1>
        <SvgAnimation />
        <p>Discover the world with comfort and style</p>
      </div>
    ),
  },
  /* ... other sections unchanged ... */
  {
    id: 'about',
    path: '/about',
    title: 'About Us',
    content: (
      <div className="section-content">
        <h1>About Mathan Travels</h1>
        <p>Your trusted travel partner since 2020</p>
      </div>
    ),
  },
  {
    id: 'booking',
    path: '/booking',
    title: 'Book Your Trip',
    content: (
      <div className="section-content">
        <h1>Book Your Next Adventure</h1>
        <p>Easy and secure booking process</p>
      </div>
    ),
  },
  {
    id: 'client',
    path: '/client',
    title: 'Client Area',
    content: (
      <div className="section-content">
        <h1>Client Dashboard</h1>
        <p>Manage your bookings and preferences</p>
      </div>
    ),
  },
  {
    id: 'contact',
    path: '/contact',
    title: 'Contact Us',
    content: (
      <div className="section-content">
        <h1>Get in Touch</h1>
        <p>We're here to help with your travel needs</p>
      </div>
    ),
  },
];

const Landing = () => {
  const location = useLocation();
  const { handleNavigation } = useNavigation();
  const containerRef = useRef(null);
  const [isScrolling, setIsScrolling] = useState(false);

  // lock vertical body scroll while mounted
  useEffect(() => {
    const prev = { overflow: document.body.style.overflow, height: document.body.style.height };
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100%';
    return () => {
      document.body.style.overflow = prev.overflow || '';
      document.body.style.height = prev.height || '';
    };
  }, []);

  // Wheel handler using React onWheel (better for trackpads)
  const onWheel = useCallback((e) => {
    // prevent default vertical page scroll
    e.preventDefault();

    const container = containerRef.current;
    if (!container) return;

    // Determine delta; trackpads produce smaller delta values
    // We'll combine deltaX + deltaY sensibly
    const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    // Adjust factor to taste (increase for faster movement)
    const speedFactor = e.shiftKey ? 12 : 6;
    const delta = rawDelta * speedFactor;

    const cur = container.scrollLeft;
    const width = container.clientWidth;
    const max = Math.max(0, container.scrollWidth - width);
    const next = Math.max(0, Math.min(max, cur + delta));
    container.scrollLeft = next;
  }, []);

  // Touch support: two-finger touchpads fire wheel events, but for single-touch (mobile) add touch handling
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let startX = 0;
    let startLeft = 0;

    const onTouchStart = (ev) => {
      if (!ev.touches || ev.touches.length !== 1) return;
      startX = ev.touches[0].clientX;
      startLeft = container.scrollLeft;
    };

    const onTouchMove = (ev) => {
      if (!ev.touches || ev.touches.length !== 1) return;
      const dx = startX - ev.touches[0].clientX;
      container.scrollLeft = Math.max(0, Math.min(container.scrollWidth - container.clientWidth, startLeft + dx));
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  // scroll listener: update URL state
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const onScroll = () => {
      if (isScrolling) return;
      const idx = Math.round(container.scrollLeft / container.clientWidth);
      const newPath = sections[idx]?.path || '/home';
      if (location.pathname !== newPath) handleNavigation(newPath);
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, [isScrolling, location.pathname, handleNavigation]);

  // route -> scroll to section
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const idx = sections.findIndex(s => s.path === location.pathname);
    if (idx !== -1) {
      setIsScrolling(true);
      container.scrollTo({ left: idx * container.clientWidth, behavior: 'smooth' });
      const t = setTimeout(() => setIsScrolling(false), 700);
      return () => clearTimeout(t);
    }
  }, [location.pathname]);

  // keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') containerRef.current?.scrollBy({ left: -containerRef.current.clientWidth, behavior: 'smooth' });
      if (e.key === 'ArrowRight') containerRef.current?.scrollBy({ left: containerRef.current.clientWidth, behavior: 'smooth' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      className="landing-container"
      ref={containerRef}
      tabIndex={0}              /* makes wheel events reliable on some platforms */
      onWheel={onWheel}        /* React wheel handler */
      aria-label="Horizontal landing"
    >
      <div className="sections-wrapper">
        {sections.map(({ id, title, content }) => (
          <section key={id} id={id} className="section" aria-label={title}>
            {content}
          </section>
        ))}
      </div>
    </div>
  );
};

export default Landing;
