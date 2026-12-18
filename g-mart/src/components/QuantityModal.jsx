import React, { useState } from 'react';
import { formatRupees } from '../data/products';
import './QuantityModal.css';

export default function QuantityModal({ product, onClose, onConfirm }) {
  const [weight, setWeight] = useState(1);
  const [packs, setPacks] = useState(1);
  if (!product) return null;
  const imageError = (event) => { event.currentTarget.style.visibility = 'hidden'; };
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="quantity-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={onClose} aria-label="Close">×</button><div className="modal-product"><img src={product.image} alt={product.name} onError={imageError}/><div><span className="eyebrow">{product.category}</span><h2 id="modal-title">{product.name}</h2><p>{product.description}</p></div></div><div className="weight-options">{[.25,.5,1].map((option)=><button key={option} className={weight===option?'weight-selected':''} onClick={()=>setWeight(option)}><strong>{option===.25?'250 g':option===.5?'500 g':product.sellingUnit}</strong><span>{formatRupees(product.price*option)}</span></button>)}</div><div className="quantity-row"><span>Number of packs</span><div className="stepper"><button onClick={()=>setPacks(Math.max(1,packs-1))} aria-label="Decrease quantity">−</button><b>{packs}</b><button onClick={()=>setPacks(packs+1)} aria-label="Increase quantity">+</button></div></div><div className="modal-total"><span>Total</span><strong>{formatRupees(product.price*weight*packs)}</strong></div><button className="confirm-add" onClick={()=>onConfirm(product,weight,packs)}>Add to cart <span>· {packs} {packs===1?'pack':'packs'}</span></button></section></div>;
}
