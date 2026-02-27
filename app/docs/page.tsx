import React from "react";
import { BookOpen, Rocket, Terminal, Code2, Play, FolderTree, Cpu, ArrowRight } from "lucide-react";

export default function Docs() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
     
      <h1 className="text-4xl font-bold mb-4 text-orange-500 flex items-center gap-3">
        <BookOpen size={40} />
        Documentation
      </h1>
    
      <div className="mb-8">
        <p className="text-lg text-gray-700 mb-4">
          Welcome to the documentation. Here you will find information about how to
          build, configure, and use our Next.js application.
        </p>
      </div>

    
      <h2 className="text-3xl font-bold mb-4 text-orange-600 flex items-center gap-3">
        <Rocket size={32} />
        Get Started
      </h2>
      <div className="mb-8">
        <p className="text-gray-700 mb-4">
          To get started with Next.js, you need to create a new application using
          create-next-app command.
        </p>
      </div>

      
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-2 text-black flex items-center gap-2">
          <Terminal size={20} className="text-orange-500" />
          Create Next App
        </h3>
        <div className="bg-black text-orange-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
          <p className="mb-2 text-gray-400"># Using npm</p>
          <p className="mb-2">npx create-next-app@latest my-app</p>
          
        </div>
      </div>

      
      <h3 className="text-2xl font-bold mb-4 text-orange-600 flex items-center gap-3">
        <Play size={28} />
        Usage
      </h3>
      <div className="mb-8">
        <div className="bg-orange-500 text-white p-6 rounded-lg font-mono text-sm">
          <p className="mb-2 opacity-90">cd my-app</p>
          <p className="flex items-center gap-2">
            npm run dev 
            <ArrowRight size={16} />
          </p>
        </div>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-orange-50 p-6 rounded-lg">
          <div className="flex items-center gap-3 mb-2">
            <FolderTree className="text-orange-500" size={24} />
            <h4 className="font-bold text-black">Project Structure</h4>
          </div>
          <p className="text-gray-600 text-sm">Learn about the app directory and file routing</p>
        </div>
        
        <div className="bg-orange-50 p-6 rounded-lg">
          <div className="flex items-center gap-3 mb-2">
            <Cpu className="text-orange-500" size={24} />
            <h4 className="font-bold text-black">Server Components</h4>
          </div>
          <p className="text-gray-600 text-sm">Understand client vs server rendering</p>
        </div>
      </div>

     
      <div className="bg-gray-100 p-6 rounded-lg mb-8">
        <div className="text-gray-700 mb-4 flex items-center gap-2">
          <Code2 className="text-orange-500" size={20} />
          <span>After running the development server, you can access your Next.js application at:</span>
        </div>
        <span className="bg-orange-500 text-white rounded-sm h-8 inline-flex items-center px-3 font-mono">
          http://localhost:3000
        </span>
      </div>
    </div>
  );
}
