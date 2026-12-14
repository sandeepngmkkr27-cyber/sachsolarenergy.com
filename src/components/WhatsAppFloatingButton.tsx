import { MessageCircle } from 'lucide-react';
const COMPANY_INFO = {
  name: 'Sach Solar Energy',
  phone: '9416801584',
  email: 'sandeepngmkkr27@gmail.com',
  address: 'Amin Road, Kurukshetra, Haryana',
};

export function WhatsAppFloatingButton() {
  return (
    <a
      href={COMPANY_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SACH SOLAR ENERGY on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#16A34A] text-white font-semibold text-sm shadow-lg hover:bg-[#14532D] transition-transform duration-150 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
