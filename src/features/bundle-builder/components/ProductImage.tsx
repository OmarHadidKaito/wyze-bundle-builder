import { Shield } from 'lucide-react';

export function ProductImage({ image }: { image: string | null }) {
  return image ? (
    <img src={image} alt="" className="size-full object-contain" />
  ) : (
    <Shield aria-hidden="true" className="m-auto w-2/3 text-accent" />
  );
}
