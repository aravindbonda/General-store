import React from 'react';
import { formatRupees } from '../data/products';
import './ProductCard.css';
export default function ProductCard({ product, onAdd }) {
  const handleImageError = (event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-missing'); };
  return <article className="product-card"><div className="product-photo"><img src={product.image} alt={product.name} onError={handleImageError}/><span className="photo-fallback" aria-hidden="true">{product.name.split(' ').map((word) => word[0]).join('').slice(0,2)}</span><span className="product-category">{product.category}</span></div><div className="product-info"><h3>{product.name}</h3><p>{product.description}</p><div className="product-card-bottom"><strong>{formatRupees(product.price)} <small>/ {product.sellingUnit}</small></strong><button onClick={() => onAdd(product)}>Add <span>+</span></button></div></div></article>;
}
