import React from 'react';
import Link from 'next/link';
import { BookOpen, ChevronRight, LayoutGrid, Terminal, Code, FileCode, Settings, BookMarked } from 'lucide-react';

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const docsSections = [
    {
      title: 'Getting Started',
      href: '/docs/getting-started',
      icon: BookOpen,
    },
    {
      title: 'Installation',
      href: '/docs/installation',
      icon: Terminal,
    },
    {
      title: 'API Reference',
      href: '/docs/api',
      icon: Code,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="md:w-64 flex-shrink-0">
            <div className="sticky top-24">
              <div className="bg-orange-50 rounded-xl p-6">
                <h2 className="text-lg font-bold text-black flex items-center gap-2 mb-4">
                  <BookMarked className="text-orange-500" size={20} />
                  Documentation
                </h2>
                <nav className="space-y-2">
                  {docsSections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <Link
                        key={section.href}
                        href={section.href}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-orange-100 hover:text-orange-600 transition-colors"
                      >
                        <Icon size={18} className="text-orange-500" />
                        <span className="font-medium">{section.title}</span>
                        <ChevronRight size={16} className="ml-auto" />
                      </Link>
                    );
                  })}
                </nav>
              </div>
              
              {/* Quick Links */}
              <div className="mt-6 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-black mb-3 flex items-center gap-2">
                  <LayoutGrid size={18} className="text-orange-500" />
                  Quick Links
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/docs" className="text-orange-500 hover:underline">
                      ← Back to Docs
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-gray-600 hover:text-orange-500">
                      Need Help? →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
