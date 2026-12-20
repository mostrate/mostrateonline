import { contact, whatsappUrl } from "@/lib/config";

/**
 * Botón flotante de WhatsApp (abajo a la derecha) para las páginas de
 * Mostrate. No se muestra si `contact.whatsapp.number` está vacío.
 * Con el menú mobile abierto (`body[data-menu=abierto]`, lo marca Nav) queda
 * `invisible`, lo que además lo saca del recorrido de foco del teclado.
 */
export default function WhatsAppFloat() {
  if (!contact.whatsapp.number) return null;

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={contact.whatsapp.floatLabel}
      title={contact.whatsapp.floatLabel}
      className="fixed bottom-[max(20px,env(safe-area-inset-bottom))] right-[max(20px,env(safe-area-inset-right))] z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-accent text-content shadow-[0_8px_28px_rgba(79,127,255,0.35)] md:h-16 md:w-16 transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-content motion-reduce:transition-none motion-reduce:hover:scale-100 [body[data-menu=abierto]_&]:invisible"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 md:h-8 md:w-8" fill="currentColor">
        <path d="M16.004 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.258.59 4.46 1.71 6.4L3.1 28.8l6.57-1.72A12.74 12.74 0 0 0 16 28.8h.004C23.064 28.8 28.8 23.06 28.8 16c0-3.42-1.33-6.636-3.75-9.054A12.71 12.71 0 0 0 16.004 3.2Zm0 23.44h-.003a10.6 10.6 0 0 1-5.4-1.48l-.387-.23-3.9 1.022 1.04-3.8-.252-.39A10.6 10.6 0 0 1 5.36 16c0-5.866 4.776-10.64 10.648-10.64a10.58 10.58 0 0 1 7.524 3.12A10.57 10.57 0 0 1 26.64 16c0 5.87-4.776 10.64-10.636 10.64Zm5.834-7.968c-.32-.16-1.89-.932-2.184-1.04-.292-.106-.506-.16-.72.16-.212.32-.826 1.04-1.012 1.254-.186.212-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.78-2.214-.186-.32-.02-.492.14-.652.144-.142.32-.374.48-.56.16-.188.212-.32.32-.534.106-.212.052-.4-.028-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01a1.18 1.18 0 0 0-.852.4c-.292.32-1.118 1.092-1.118 2.664 0 1.572 1.144 3.09 1.304 3.304.16.212 2.252 3.44 5.456 4.824.762.33 1.358.526 1.822.672.766.244 1.462.21 2.014.128.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.386.186-1.518-.078-.134-.292-.214-.612-.374Z" />
      </svg>
    </a>
  );
}
