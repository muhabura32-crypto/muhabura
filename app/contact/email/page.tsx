import { Mail } from "lucide-react";

export default function EmailPage() {
  return (
    <div className="bg-orange-50 p-8 rounded-xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-orange-500 p-3 rounded-lg">
          <Mail className="text-white" size={24} />
        </div>
        <h2 className="text-xl font-bold text-black">Email Address</h2>
      </div>
      <p className="text-gray-600 mb-4">Send us an email anytime!</p>
      <a 
        href="mailto:muhabura32@gmail.com" 
        className="text-2xl font-bold text-orange-500 hover:text-orange-600 transition flex items-center gap-2"
      >
        <Mail size={24} />
        muhabura32@gmail.com
      </a>
    </div>
  );
}
