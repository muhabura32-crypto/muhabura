import { Terminal, Package, Download, Wrench, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function InstallationPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-orange-500 flex items-center gap-3 mb-4">
          <Download size={40} />
          Installation
        </h1>
        <p className="text-lg text-gray-700">
          Step-by-step guide to installing and configuring your development environment.
        </p>
      </div>

      {/* System Requirements */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-black mb-4 flex items-center gap-2">
          <Wrench size={24} className="text-orange-500" />
          System Requirements
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-orange-50 p-6 rounded-xl">
            <h3 className="font-bold text-black mb-3">Minimum Requirements</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Node.js 18.17 or higher</li>
              <li>• 4GB RAM</li>
              <li>• 10GB free disk space</li>
            </ul>
          </div>
          <div className="bg-orange-50 p-6 rounded-xl">
            <h3 className="font-bold text-black mb-3">Recommended</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Node.js 20.x LTS</li>
              <li>• 8GB+ RAM</li>
              <li>• 20GB free disk space</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Installation Methods */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-black mb-4">Installation Methods</h2>
        
        {/* npm */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-black mb-3 flex items-center gap-2">
            <Package size={20} className="text-orange-500" />
            Using npm
          </h3>
          <div className="bg-black text-orange-400 p-4 rounded-lg font-mono text-sm">
            <p>npx create-next-app@latest my-app</p>
          </div>
        </div>

        {/* yarn */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-black mb-3 flex items-center gap-2">
            <Package size={20} className="text-orange-500" />
            Using yarn
          </h3>
          <div className="bg-black text-orange-400 p-4 rounded-lg font-mono text-sm">
            <p>yarn create next-app my-app</p>
          </div>
        </div>

        {/* pnpm */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-black mb-3 flex items-center gap-2">
            <Package size={20} className="text-orange-500" />
            Using pnpm
          </h3>
          <div className="bg-black text-orange-400 p-4 rounded-lg font-mono text-sm">
            <p>pnpm create next-app my-app</p>
          </div>
        </div>
      </section>

      {/* Verify Installation */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-black mb-4 flex items-center gap-2">
          <CheckCircle size={24} className="text-green-500" />
          Verify Installation
        </h2>
        <div className="bg-black text-orange-400 p-6 rounded-xl font-mono text-sm">
          <p className="mb-2 text-gray-400"># Check Node.js version</p>
          <p className="mb-4">node --version</p>
          
          <p className="mb-2 text-gray-400"># Check npm version</p>
          <p className="mb-4">npm --version</p>
          
          <p className="mb-2 text-gray-400"># Navigate to project and run</p>
          <p>cd my-app && npm run dev</p>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex gap-4">
        <Link 
          href="/docs/getting-started" 
          className="bg-gray-100 px-6 py-3 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
        >
          <ArrowRight size={18} className="rotate-180" />
          Previous: Getting Started
        </Link>
        <Link 
          href="/docs/api" 
          className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition flex items-center gap-2"
        >
          Next: API Reference
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
