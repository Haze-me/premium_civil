import { MessageCircle, Phone } from 'lucide-react';

/** Chat bubble with a handset, composed from Lucide icons. */
export default function WhatsAppIcon({ className = '' }) {
  return (
    <span aria-hidden="true" className={`relative inline-block size-5 ${className}`}>
      <MessageCircle className="!size-full !translate-x-0" strokeWidth={1.8} />
      <Phone className="absolute left-1/2 top-1/2 !size-[45%] !-translate-x-1/2 -translate-y-1/2" strokeWidth={2.4} />
    </span>
  );
}
