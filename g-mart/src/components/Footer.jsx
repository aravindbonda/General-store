import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
export default function Footer(){return <footer className="footer"><div className="shell footer-grid"><div><Link className="footer-brand" to="/">G-Mart<span>.</span></Link><p>Your neighbourhood pantry, thoughtfully stocked with everyday essentials and quality favourites.</p></div><div><h3>Quick links</h3><Link to="/">Home</Link><Link to="/explore">Explore</Link><Link to="/cart">Cart</Link></div><div><h3>Visit or call</h3><p>Your local G-Mart grocery shop<br/>Phone: Add your shop number<br/>Hours: Everyday, 8 am – 9 pm</p></div></div><div className="shell footer-bottom">© {new Date().getFullYear()} G-Mart. Made for your everyday.</div></footer>}
