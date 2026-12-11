import { Phone, MessageCircle } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-black/10 bg-white p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      <a href={`tel:+${SITE.whatsappNumber}`} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-navy font-bold text-navy">
        <Phone className="h-5 w-5" aria-hidden /> Call
      </a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-600 font-bold text-white">
        <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
      </a>
    </div>
  );
}
