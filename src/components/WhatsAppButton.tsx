import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  // Numéro WhatsApp du support (à remplacer par le vrai numéro)
  const phoneNumber = '22997000000'; // Format international sans le +
  const message = encodeURIComponent('Bonjour, j\'ai besoin d\'aide concernant le site de l\'Archidiocèse de Cotonou.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Contacter le support via WhatsApp"
    >
      <div className="relative">
        {/* Pulse animation */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-75"></div>
        
        {/* Main button */}
        <div className="relative bg-[#25D366] hover:bg-[#20BA5A] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center">
          <MessageCircle className="w-7 h-7" fill="white" />
        </div>
        
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block">
          <div className="bg-gray-900 text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap shadow-xl">
            Besoin d'aide ? Contactez-nous
            <div className="absolute top-full right-6 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-gray-900"></div>
          </div>
        </div>
      </div>
    </a>
  );
}
