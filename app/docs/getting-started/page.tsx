import { Rocket, CheckCircle, ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";

export default function GettingStartedPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-orange-500 flex items-center gap-3 mb-4">
          <Rocket size={40} />
          Getting Started
        </h1>
        <p className="text-lg text-gray-700">
          Learn how to set up and start using our Next.js application in just a few minutes.
        </p>
      </div>

      {/* Prerequisites */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-black mb-4 flex items-center gap-2">
          <BookOpen size={24} className="text-orange-500" />
          Prerequisites
        </h2>
        <div className="bg-gray-50 p-6 rounded-xl">
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <CheckCircle className="text-green-500" size={20} />
              <span className="text-gray-700">Node.js 18.17 or later</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="text-green-500" size={20} />
              <span className="text-gray-700">npm, yarn, or pnpm package manager</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="text-green-500" size={20} />
              <span className="text-gray-700">Code editor (VS Code recommended)</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Quick Start */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-black mb-4">Quick Start</h2>
        <div className="bg-black text-orange-400 p-6 rounded-xl font-mono text-sm">
          <p className="mb-2 text-gray-400"># Create a new Next.js app</p>
          <p className="mb-4">npx create-next-app@latest my-app</p>
          
          <p className="mb-2 text-gray-400"># Navigate to the project</p>
          <p className="mb-4">cd my-app</p>
          
          <p className="mb-2 text-gray-400"># Start the development server</p>
          <p>npm run dev</p>
        </div>
      </section>

      {/* Next Steps */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-black mb-4">Next Steps</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link 
            href="/docs/installation" 
            className="bg-orange-50 p-6 rounded-xl hover:bg-orange-100 transition group"
          >
            <h3 className="font-bold text-black group-hover:text-orange-500 flex items-center gap-2">
              <ArrowRight size={20} />
              Installation Guide
            </h3>
            <p className="text-gray-600 mt-2">Learn more about installing dependencies</p>
          </Link>
          
          <Link 
            href="/docs/api" 
            className="bg-orange-50 p-6 rounded-xl hover:bg-orange-100 transition group"
          >
            <h3 className="font-bold text-black group-hover:text-orange-500 flex items-center gap-2">
              <ArrowRight size={20} />
              API Reference
            </h3>
            <p className="text-gray-600 mt-2">Explore the API documentation</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
