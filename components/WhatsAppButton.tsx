"use client";

import { FaWhatsapp } from "react-icons/fa6";

export function WhatsAppButton() {
  return (
    <button
      onClick={() => window.open("https://wa.me/5591982568085", "_blank")}
      className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center gap-2 px-3 py-3 md:px-6 md:py-3"
      aria-label="Falar no WhatsApp"
    >
      <FaWhatsapp className="text-xl md:text-2xl" />
      <span className="hidden md:inline font-semibold">Fale Conosco</span>
    </button>
  );
}
