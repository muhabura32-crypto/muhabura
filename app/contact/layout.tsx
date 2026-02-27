import React from 'react';
import Link from 'next/link';

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen p-8 bg-white text-black">
      <header className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight capitalize text-black">Contact</h1>
        
        <nav className="flex gap-6 mt-6 border-b border-gray-200 pb-4">
          <Link 
            href="/contact/email" 
            className="text-sm font-medium text-orange-500 hover:text-orange-700 transition-colors duration-200 ease-in-out"
          >
            Email Address
          </Link>
          <Link 
            href="/contact/phone" 
            className="text-sm font-medium text-orange-500 hover:text-orange-700 transition-colors duration-200 ease-in-out"
          >
            Phone Number
          </Link>
        </nav>

        <main className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
          {children}
        </main>
      </header>
    </div>
  );
}
