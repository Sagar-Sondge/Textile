import { waLink } from "../config/site";
export default function WhatsAppButton() {

  const url = waLink();

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ashva Global on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group md:bottom-6 md:right-6"
    >
      <div className="relative flex items-center">
        
        {/* Tooltip */}
        <span className="absolute right-16 hidden md:block bg-[#1B2748] text-[#F5F0E3] text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 whitespace-nowrap">
          Chat with us
        </span>

        {/* Pulse */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 animate-ping"></span>

        {/* Button */}
        <div className="relative bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-lg transition transform hover:scale-110 flex items-center justify-center">
          
          {/* WhatsApp SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            className="w-7 h-7 fill-white"
          >
            <path d="M16 .4C7.3.4.4 7.3.4 16c0 2.8.7 5.5 2.1 7.9L.3 31.7l8-2.1c2.3 1.3 4.9 2 7.7 2 8.7 0 15.6-6.9 15.6-15.6S24.7.4 16 .4zm0 28.6c-2.5 0-4.9-.7-6.9-2l-.5-.3-4.7 1.2 1.3-4.6-.3-.5c-1.3-2-2-4.3-2-6.8 0-7.2 5.9-13.1 13.1-13.1s13.1 5.9 13.1 13.1S23.2 29 16 29zm7.2-9.8c-.4-.2-2.3-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.2.3-.9 1.2-1.1 1.4-.2.2-.4.3-.7.1-.4-.2-1.5-.6-2.8-1.9-1-1-1.7-2.2-1.9-2.6-.2-.4 0-.6.1-.7.1-.1.3-.4.4-.6.1-.2.2-.4.3-.6.1-.2 0-.5 0-.7 0-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.1.8.3 1.4.5 1.9.6.8.2 1.6.2 2.2.1.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5z"/>
          </svg>

        </div>
      </div>
    </a>
  );
}