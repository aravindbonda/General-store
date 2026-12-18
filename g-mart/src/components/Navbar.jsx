import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header"><nav className="navbar shell" aria-label="Main navigation">
    <NavLink to="/" className="brand" onClick={close}><span className="brand-mark">G</span><span>G-Mart<small>GOOD FOOD, EVERY DAY</small></span></NavLink>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}><span/><span/><span/></button>
    <div className={`nav-links ${open ? 'nav-open' : ''}`}>
      <NavLink to="/" end onClick={close}>Home</NavLink><NavLink to="/explore" onClick={close}>Explore</NavLink>
      <NavLink to="/cart" className="cart-link" onClick={close}>Cart <span className="cart-badge">{count}</span></NavLink>
    </div>
  </nav></header>;
}
