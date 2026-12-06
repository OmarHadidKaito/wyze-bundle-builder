import React from 'react';
import { Camera, ChevronDown, ChevronUp, Layers, Radio, Shield } from 'lucide-react';
import { options, lineKey, products, steps } from './bundle.js';
import { Picture, Price, Stepper } from './Controls.jsx';

const icons = { cameras: Camera, plan: Shield, sensors: Radio, accessories: Layers };

function ProductCard({ product, bundle, choose, adjust, onDetails }) {
  const variants = options(product);
  const active = variants.find(v => v.id === bundle.active[product.id]);
  const selected = variants.some(v => bundle.quantities[lineKey(product, v)] > 0);
  const key = lineKey(product, active);
  const discount = Math.round(100 * (1 - product.price / product.original));
  return <article className={'product' + (selected ? ' selected' : '')}>
    <div className="product-photo">
      {discount > 0 && <span className="discount">Save {discount}%</span>}
      <Picture image={active.image} />
    </div>
    <div className="product-content">
      <h3>{product.name}</h3>
      <p>{product.description} <button className="link" onClick={() => onDetails(product)}>Learn More</button></p>
      {product.variants && <div className="variants" role="group" aria-label={product.name + ' color'}>
        {variants.map(v => <button key={v.id} aria-pressed={v.id === active.id} onClick={() => choose(product.id, v.id)}>
          <img src={v.image} alt="" />{v.label}
        </button>)}
      </div>}
      <div className="product-bottom">
        <Stepper name={[product.name,active.label].filter(Boolean).join(' ')} value={bundle.quantities[key]} onChange={delta => adjust(key, delta)} />
        <Price {...product} />
      </div>
    </div>
  </article>;
}

export default function Builder({ bundle, lines, toggle, choose, adjust, onDetails, review }) {
  return <section className="builder" aria-label="System builder">
    {steps.map((step, index) => {
      const open = bundle.open === step.id;
      const Icon = icons[step.id];
      const count = new Set(lines.filter(l => l.product.category === step.id).map(l => l.product.id)).size;
      const next = steps[index + 1];
      return <section className="step" key={step.id}>
        <h2><button className="step-heading" id={'heading-' + step.id} aria-expanded={open} aria-controls={'body-' + step.id} onClick={() => toggle(open ? null : step.id)}>
          <small>Step {index + 1} of 4</small>
          <span className="step-icon"><Icon size={22} strokeWidth={1.6} /></span>
          <span>{step.title}</span>
          <span className="step-status">{open && <span>{count} selected</span>}{open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</span>
        </button></h2>
        <div id={'body-' + step.id} hidden={!open} className="step-body">
          {products.filter(p => p.category === step.id).map(product => <ProductCard key={product.id} {...{ product, bundle, choose, adjust, onDetails }} />)}
          <button className="next" onClick={() => {
            if (!next) return review();
            toggle(next.id);
            document.getElementById('heading-' + next.id)?.focus();
          }}>{next ? 'Next: ' + next.title : 'Review your system'}</button>
        </div>
      </section>;
    })}
  </section>;
}
