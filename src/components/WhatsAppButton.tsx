/* 
  WhatsApp Floating Button Component
  Fixed position button for instant WhatsApp communication
*/

import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

const WhatsAppButton = ({ 
  phoneNumber = "+233000000000", 
  message = "Hello, I would like to get more information about GJPD." 
}: WhatsAppButtonProps) => {
  /* Create WhatsApp URL with encoded message */
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-btn bg-[#25D366] hover:bg-[#20BA5C] text-white"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
