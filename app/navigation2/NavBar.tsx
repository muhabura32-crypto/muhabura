'use client';
import Link from 'next/link';
import { Home, User, Mail, FileText, ChevronRight, ChevronLeft } from 'lucide-react';

const menuItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'About', href: '/about', icon: User },
  { label: 'Contact', href: '/contact', icon: Mail },
  {
    label: 'Docs',
    href: '/docs',
    icon: FileText,
    submenu: [
      { label: 'React.js', href: '/docs/react' },
      { label: 'Next.js', href: '/docs/next' },
      { label: 'TypeScript', href: '/docs/typescript' },
    ],
  },
];

export default function NavBar() {
  return (
    <div className="relative group p-4">
      {/* Trigger Button */}
      <button className="px-4 py-2 text-white bg-gray-900 hover:bg-orange-500/20 rounded-lg border border-orange-500/30">
        Menu
      </button>

      {/* Main Menu Dropdown */}
      <div className="absolute top-full right-8  mt-2 w-56 bg-black border border-orange-500/30 rounded-xl shadow-2xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-2 space-y-1">
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const hasSubmenu = item.submenu && item.submenu.length > 0;
            return (
              <div key={item.href} className="relative group/item">
                <Link
                  href={item.href}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg font-medium text-white hover:bg-orange-500/20"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </div>
                  {hasSubmenu && <ChevronRight size={16} className="opacity-60" />}
                </Link>

                {/* Submenu - Positioned to the LEFT of the parent item */}
                {hasSubmenu && (
                  <div className="absolute top-0 right-full mr-2 w-48 bg-black border border-orange-500/30 rounded-xl shadow-2xl z-50 opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200">
                    <nav className="p-2 space-y-1">
                      {item.submenu?.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-200 hover:bg-orange-500/20 hover:text-white"
                        >
                          <ChevronLeft size={14} className="opacity-40"/>
                          {subItem.label}
                        </Link>
                      ))}
                    </nav>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}