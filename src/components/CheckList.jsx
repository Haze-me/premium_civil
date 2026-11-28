import { Check } from 'lucide-react';

export default function CheckList({ items, tone = 'light', className = '' }) {
  const dark = tone === 'dark';
  return (
    <ul className={`grid gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className={`flex gap-3 leading-relaxed ${dark ? 'text-white/80' : ''}`}>
          <Check aria-hidden="true" className={`mt-1 size-4 shrink-0 ${dark ? 'text-gold-300' : 'text-gold-700'}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
