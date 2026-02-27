import { MessageCircle, Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="p-8 bg-white">
      <h1 className="text-3xl font-bold mb-6 text-black flex items-center gap-3">
        <MessageCircle className="text-orange-500" size={36} />
        Contact Us
      </h1>
      <p className="text-gray-600 mb-8">Get in touch with us for any inquiries or support.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a 
          href="/contact/email"
          className="bg-orange-50 p-6 rounded-xl hover:bg-orange-100 transition group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-orange-500 p-3 rounded-lg">
              <Mail className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-black group-hover:text-orange-500 transition">Email Us</h3>
              <p className="text-gray-600 text-sm">Send us an email</p>
            </div>
          </div>
        </a>
        
        <a 
          href="/contact/phone"
          className="bg-orange-50 p-6 rounded-xl hover:bg-orange-100 transition group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-orange-500 p-3 rounded-lg">
              <Phone className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-black group-hover:text-orange-500 transition">Call Us</h3>
              <p className="text-gray-600 text-sm">Reach us by phone</p>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
