import React from 'react';
import { Minus, Plus, ShieldCheck } from 'lucide-react';
import { money } from './bundle.js';

export function Stepper({ value, name, onChange }) {
  return <div className="stepper" role="group" aria-label={name + ' quantity'}>
    <button aria-label={'Remove one ' + name} disabled={!value} onClick={() => onChange(-1)}><Minus size={13} /></button>
    <span>{value}</span>
    <button aria-label={'Add one ' + name} onClick={() => onChange(1)}><Plus size={13} /></button>
  </div>;
}

export function Price({ price, original }) {
  return <span className="price">{original > price && <del>{money(original)}</del>}<strong>{money(price)}</strong></span>;
}

export function Picture({ image }) {
  return image ? <img src={image} alt="" /> : <ShieldCheck className="plan-symbol" aria-hidden="true" />;
}
