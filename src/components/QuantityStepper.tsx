import { Minus, Plus } from 'lucide-react';

interface Props {
  name: string;
  value: number;
  onChange: (delta: number) => void;
  compact?: boolean;
}

export function QuantityStepper({ value, name, onChange, compact = false }: Props) {
  const button =
    'grid size-6 place-items-center rounded-sm hover:bg-teal-100 disabled:opacity-30 sm:size-5 ' +
    (compact ? 'bg-white' : 'bg-slate-100');
  return (
    <div
      role="group"
      aria-label={name + ' quantity'}
      className="flex items-center gap-1 tabular-nums"
    >
      <button
        className={button}
        aria-label={'Remove one ' + name}
        disabled={!value}
        onClick={() => onChange(-1)}
      >
        <Minus size={12} />
      </button>
      <span className="min-w-4 text-center">{value}</span>
      <button className={button} aria-label={'Add one ' + name} onClick={() => onChange(1)}>
        <Plus size={12} />
      </button>
    </div>
  );
}
