export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919704562194?text=Hello%20S2D%20Architects%2C%20I%20would%20like%20to%20discuss%20a%20project."
      target="_blank"
      rel="noopener"
      aria-label="Chat with S2D Architects on WhatsApp"
      className="whatsapp-float fixed bottom-5 right-5 z-40 inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-full font-label text-label-mono uppercase shadow-lg hover:bg-surface-obsidian transition-colors duration-state-change"
    >
      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
        chat
      </span>{' '}
      WhatsApp
    </a>
  )
}
