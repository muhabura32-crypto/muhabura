"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, Globe } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  const sections = [
    {
      title: "Products",
      links: ["Exchange", "Earn", "Wallet", "Card"],
    },
    {
      title: "Resources",
      links: ["Blog", "Guides", "Developers", "Security"],
    },
    {
      title: "Company",
      links: ["About", "Careers", "Press", "Contact"],
    },
    {
      title: "Support",
      links: ["Help Center", "Announcements", "API Status", "Terms"],
    },
  ];

  return (
    <footer className="bg-black text-white border-t border-orange-700">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-bold">Next</span>
            </Link>
            <p className="text-sm text-gray-300 max-w-sm">
              Build modern frontends with Next.js — resources, tools and
              best-practices to ship production-ready user experiences.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-white">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="Github" className="text-gray-300 hover:text-white">
                <Github size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-300 hover:text-white">
                <Linkedin size={20} />
              </a>
              <a href="#" aria-label="Blog" className="text-gray-300 hover:text-white">
                <Globe size={20} />
              </a>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {sections.map((s) => (
              <div key={s.title}>
                <h4 className="text-sm font-bold uppercase text-gray-200 mb-3">
                  {s.title}
                </h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  {s.links.map((l) => (
                    <li key={l}>
                      <Link href="#" className="hover:text-white">
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-bold uppercase text-gray-200 mb-3">Stay updated</h4>
            <p className="text-sm text-gray-300 mb-4">Subscribe to our newsletter for product updates and tutorials.</p>

            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <label className="sr-only">Email</label>
              <input
                type="email"
                placeholder="you@site.com"
                className="w-full rounded-md px-3 py-2 bg-white/5 placeholder-gray-400 text-white focus:outline-none"
              />
              <button className="btn-primary">Subscribe</button>
            </form>

            <div className="mt-6 text-sm text-gray-400 flex items-center gap-2">
              <Mail size={16} />
              <span>support@next.local</span>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-orange-800 pt-6 text-center text-xs text-gray-400">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
            <p>
              &copy; {year} L5 SOFTWARE DEVELOPMENT B. — All rights reserved.
            </p>
            <div className="flex items-center gap-4 justify-center">
              <Link href="#" className="hover:text-white">
                Privacy
              </Link>
              <Link href="#" className="hover:text-white">
                Terms
              </Link>
              <Link href="#" className="hover:text-white">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
