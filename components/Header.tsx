"use client";

import Link from "next/link";
import NavBar from "@/app/navigation2/NavBar";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black border-b border-orange-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          
          
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-2xl font-bold text-white hidden sm:block">
              Next
            </span>
          </Link>

          
          <NavBar />

        </div>
      </div>
    </header>
  );
}
