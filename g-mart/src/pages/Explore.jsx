import React, { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import QuantityModal from '../components/QuantityModal';
import { useCart } from '../context/CartContext';
import { categories, products } from '../data/products';
import './Explore.css';

export default function Explore(){
 const [category,setCategory]=useState('All Items');const [search,setSearch]=useState('');const [selected,setSelected]=useState(null);const [notice,setNotice]=useState('');const {addItem}=useCart();
 const visible=useMemo(()=>products.filter((p)=>(category==='All Items'||p.category===category)&&p.name.toLowerCase().includes(search.trim().toLowerCase())),[category,search]);
 const confirm=(product,weight,packs)=>{addItem(product,weight,packs);setSelected(null);setNotice(`${product.name} added to your cart`);window.setTimeout(()=>setNotice(''),2400)};
 return <main className="explore-page shell"><div className="page-intro"><div><span className="eyebrow">THE G-MART PANTRY</span><h1>Explore the collection</h1><p>Good ingredients for every day, gathered in one place.</p></div><span className="product-count">{visible.length} products</span></div><div className="explore-toolbar"><div className="filter-list" aria-label="Filter by category">{['All Items',...categories].map((item)=><button key={item} className={category===item?'filter-active':''} onClick={()=>setCategory(item)}>{item}</button>)}</div><label className="search-box"><span>⌕</span><input type="search" placeholder="Search groceries..." value={search} onChange={(e)=>setSearch(e.target.value)}/><kbd>⌘ K</kbd></label></div><div className="explore-results"><span>Showing <strong>{visible.length}</strong> items</span><span>Fresh picks for your pantry</span></div>{visible.length?<div className="products-grid">{visible.map((product)=><ProductCard key={product.id} product={product} onAdd={setSelected}/>)}</div>:<div className="empty-results"><span>⌕</span><h2>No groceries found</h2><p>Try another search or browse all categories.</p><button onClick={()=>{setSearch('');setCategory('All Items')}}>Clear filters</button></div>}{notice&&<div className="toast-message" role="status">✓ &nbsp;{notice}</div>}<QuantityModal product={selected} onClose={()=>setSelected(null)} onConfirm={confirm}/></main>
}
