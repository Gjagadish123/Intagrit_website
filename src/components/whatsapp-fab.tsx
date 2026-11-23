import { WHATSAPP_URL } from "@/lib/contact";

/**
 * Floating WhatsApp button.
 *
 * Mounted in app/layout.tsx OUTSIDE #smooth-wrapper: ScrollSmoother transforms
 * the content div, and a transformed ancestor breaks position:fixed for
 * everything inside it.
 *
 * z-40 puts it above page content but under the mobile menu (z-50) and the
 * intro curtain (z-100), so it never floats over either. It sits bottom-right;
 * the scroll rail is centre-right, so they do not collide.
 */
export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with IntaGrit on WhatsApp"
      className="group fixed right-[clamp(16px,2.2vw,28px)] bottom-[clamp(16px,2.2vw,28px)] z-40 flex size-[clamp(52px,4.4vw,60px)] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_24px_rgba(14,17,22,0.28)] transition-transform duration-300 hover:scale-105 focus-visible:scale-105 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      {/* lucide-react has no brand glyphs; this is the official WhatsApp mark. */}
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-[55%]"
      >
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.14-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35Z" />
        <path d="M12.04 2C6.6 2 2.17 6.43 2.16 11.88c0 1.74.46 3.44 1.32 4.94L2 22.4l5.72-1.5a9.9 9.9 0 0 0 4.31 1.06h.01c5.44 0 9.87-4.43 9.88-9.88a9.8 9.8 0 0 0-2.89-6.99A9.8 9.8 0 0 0 12.04 2Zm5.8 15.68a8.2 8.2 0 0 1-5.8 2.4h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.82.83-3.03-.2-.31a8.2 8.2 0 0 1-1.25-4.36c0-4.53 3.7-8.22 8.22-8.22a8.2 8.2 0 0 1 8.2 8.23c0 4.53-3.69 8.22-8.2 8.22Z" />
      </svg>
    </a>
  );
}
