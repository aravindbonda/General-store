import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Cart from './pages/Cart';
import { CartProvider } from './context/CartContext';
import './App.css';

function ScrollToTop(){const {pathname}=useLocation();React.useEffect(()=>{window.scrollTo(0,0);},[pathname]);return null;}
export default function App(){return <BrowserRouter><CartProvider><ScrollToTop/><div className="app-shell"><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/explore" element={<Explore/>}/><Route path="/cart" element={<Cart/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><Footer/></div></CartProvider></BrowserRouter>}
