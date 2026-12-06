import React from 'react';
import { BadgeCheck, Truck } from 'lucide-react';
import { money, reviewOrder, steps, totals } from './bundle.js';
import { Picture, Price, Stepper } from './Controls.jsx';

export default function Review({ lines, adjust, onCheckout, onSave, notice }) {
  const { price, original } = totals(lines);
  return <aside id="review" tabIndex={-1} aria-labelledby="review-title">
    <header className="review-heading"><small>Review</small><h2 id="review-title">Your security system</h2><p>Review your personalized protection system designed to keep what matters most safe.</p></header>
    <div className="review-content">
      {lines.length === 0 && <p>Your system is empty. Add a product to get started.</p>}
      {reviewOrder.map(id => {
        const group = lines.filter(l => l.product.category === id);
        if (!group.length) return null;
        return <section className="group" key={id}>
          <h3>{steps.find(step => step.id === id).label}</h3>
          {group.map(({ product, variant, key, quantity }) => <div className="line" key={key}>
            <div className="thumb"><Picture image={variant.image} /></div>
            <div className="line-body"><div className="line-title">{product.name}{variant.label && <small>{variant.label}</small>}</div>
              <div className="line-bottom">
                <Stepper name={[product.name,variant.label].filter(Boolean).join(' ')} value={quantity} onChange={delta => adjust(key, delta)} />
                <Price price={quantity * product.price} original={quantity * product.original} />
              </div>
            </div>
          </div>)}
        </section>;
      })}
      <div className="shipping"><span><Truck size={22}/>Fast Shipping</span><strong>FREE</strong></div>
      <div className="guarantee"><BadgeCheck size={32}/>30-day satisfaction guarantee</div>
      <div className="total"><b>Total</b><Price price={price} original={original}/></div>
      {price > 0 && <p className="financing">Or 4 payments from <b>{money(Math.floor(price / 4))}</b></p>}
      {original > price && <p className="savings">You save {money(original - price)} on your system</p>}
      <button className="checkout" disabled={!lines.length} onClick={onCheckout}>Checkout</button>
      <button className="save" onClick={onSave}>Save my system for later</button>
      <div className="notice" role="status">{notice}</div>
    </div>
  </aside>;
}
