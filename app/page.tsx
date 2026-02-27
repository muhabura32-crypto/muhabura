import React from "react";
import { Code, Layers, Smartphone, Database, Server, Globe } from "lucide-react";

function Page() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center py-16 bg-black">
        <h1 className="text-5xl text-orange-500 text-center font-bold mb-2">
          L5 SOFTWARE DEVELOPMENT
        </h1>
        <h2 className="text-2xl text-white text-center mb-2">
          MODULE NAME: FRONTEND DEVELOPMENT USING REACT.JS
        </h2>
        <h3 className="text-3xl text-orange-400 text-center">
          L.O.3 DEVELOP NEXT.JS APPLICATION
        </h3>
      </div>

      {/* TypeScript Section */}
      <div className="flex flex-col items-center py-8">
        <p className="text-3xl text-orange-500 text-center mb-4">
          IN THIS LEARNING UNIT COME THE BASICS OF
        </p>
       
      </div>

      {/* TypeScript Topics Section */}
      <div className="w-full">
        <p className="bg-black text-orange-500 w-full text-2xl text-center py-4 flex items-center justify-center gap-3">
          <Code size={32} />
          MOST INTERESTING TOPICS IN TYPESCRIPT
        </p>
        <ul className="bg-gray-100 w-full text-black text-lg p-8 list-disc list-inside max-w-4xl mx-auto">
          <li className="flex items-center gap-3 mb-3">
            <span className="text-orange-500"><Code size={20} /></span>
            The definition of TypeScript
          </li>
          <li className="flex items-center gap-3 mb-3">
            <span className="text-orange-500"><Layers size={20} /></span>
            The difference between TypeScript and JavaScript
          </li>
          <li className="flex items-center gap-3 mb-3">
            <span className="text-orange-500"><Smartphone size={20} /></span>
            How TypeScript can be installed using terminal in VS Code
          </li>
          <li className="flex items-center gap-3 mb-3">
            <span className="text-orange-500"><Database size={20} /></span>
            How to use TypeScript in a React application
          </li>
          <li className="flex items-center gap-3">
            <span className="text-orange-500"><Server size={20} /></span>
            Use TypeScript in a Next.js application
          </li>
        </ul>
      </div>

      {/* Next.js Topics Section */}
      <div className="flex flex-col items-center justify-center py-16 bg-orange-50">
        <h2 className="mb-6 text-2xl text-orange-600 text-center font-bold flex items-center gap-3">
          <Globe size={32} />
          TODAY WE LOOK AT NEXT.JS:
        </h2>
        <ul className="bg-orange-500 p-8 text-white text-lg rounded-lg shadow-lg max-w-2xl">
          <li className="mb-2 flex items-center gap-3">
            <span>🚀</span> Creating a Next.js app using terminal command
          </li>
          <li className="mb-2 flex items-center gap-3">
            <span>🧪</span> Testing a Next.js application
          </li>
          <li className="mb-2 flex items-center gap-3">
            <span>📁</span> Explaining the structure of a Next.js application
          </li>
          <li className="mb-2 flex items-center gap-3">
            <span>📄</span> Create a pages directory in the app folder
          </li>
          <li className="flex items-center gap-3">
            <span>⚙️</span> Understanding client and server components
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Page;
