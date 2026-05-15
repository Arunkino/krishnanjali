import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink("Namaskaram, I would like to know more about Krishnanjali.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Krishnanjali on WhatsApp"
      className="fixed right-4 bottom-20 md:right-6 md:bottom-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping opacity-60 group-hover:opacity-0" />
      <span className="relative flex h-14 w-14 md:h-15 md:w-15 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] ring-2 ring-white/30 transition-transform hover:scale-105 active:scale-95">
        <MessageCircle className="h-7 w-7" strokeWidth={2.2} />
      </span>
    </a>
  );
}
