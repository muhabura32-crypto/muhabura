import { Phone } from "lucide-react";

export default function PhonePage() {
  return (
    <div className="bg-orange-50 p-8 rounded-xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-orange-500 p-3 rounded-lg">
          <Phone className="text-white" size={24} />
        </div>
        <h2 className="text-xl font-bold text-black">Phone Number</h2>
      </div>
      <p className="text-gray-600 mb-4">Call us during business hours!</p>
      <a 
        href="tel:079xxxxxxx" 
        className="text-2xl font-bold text-orange-500 hover:text-orange-600 transition flex items-center gap-2"
      >
        <Phone size={24} />
        079XXXXXXX
      </a>
    </div>
  );
}
