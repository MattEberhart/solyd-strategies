'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="-70 -150 1000 1000" fill="currentColor">
    <path d="M571 500q0-59-41-101t-101-42-101 42-42 101 42 101 101 42 101-42 41-101zm77 0q0 91-64 156t-155 64-156-64-64-156 64-156 156-64 155 64 64 156zm61-229q0 21-15 36t-37 15-36-15-15-36 15-36 36-15 37 15 15 36zM429 148H327l-54 2-57 5-40 11q-28 11-49 32t-33 49q-6 16-10 40t-6 58-1 53 0 59 0 43 0 43 0 59 1 53 6 58l10 40q12 28 33 49t49 32q16 6 40 11t57 5 54 2 59 0 43 0 42 0 59 0 54-2 58-5 39-11q28-11 50-32t32-49q6-16 10-40t6-58 1-53 0-59 0-43 0-43 0-59-1-53-6-58l-10-40q-11-28-32-49t-50-32q-16-6-39-11t-58-5-54-2-59 0-42 0zm428 352q0 128-3 177-5 116-69 180t-179 69q-50 3-177 3t-177-3q-116-6-180-69T3 677q-3-49-3-177t3-177q5-116 69-180t180-69q49-3 177-3t177 3q116 6 179 69t69 180q3 49 3 177z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="-60 -150 1000 1000" fill="currentColor">
    <path d="M195 349v553H11V349h184zm12-171q0 41-29 68t-75 27h-1q-46 0-74-27T0 178t29-68 75-27 74 27 29 68zm650 407v317H674V606q0-59-23-92t-71-33q-35 0-58 19t-36 48q-6 17-6 45v309H296q1-223 1-361V376l-1-27h184v80h-1q11-18 23-31t31-29 49-24 64-9q95 0 153 63t58 186z" />
  </svg>
);

function ShareDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const share = (baseUrl: string) => {
    const url = encodeURIComponent(window.location.href);
    window.open(`${baseUrl}${url}`, '_blank', 'width=600,height=400');
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-sm font-light opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        style={{ color: '#021323' }}
      >
        Share
      </button>
      {open && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 mt-1 z-50 bg-[#f9f9f9] border border-[#ebebeb]"
          style={{ width: '190px' }}
        >
          <button
            onClick={() => share('https://www.facebook.com/sharer/sharer.php?u=')}
            className="w-full text-left px-4 py-2 text-sm hover:bg-[#ebebeb] transition-colors flex items-center gap-2"
            style={{ color: '#021323' }}
          >
            <span className="font-bold text-base">f</span> Share to Facebook
          </button>
          <button
            onClick={() => share('https://twitter.com/intent/tweet?url=')}
            className="w-full text-left px-4 py-2 text-sm hover:bg-[#ebebeb] transition-colors flex items-center gap-2"
            style={{ color: '#021323' }}
          >
            <span className="font-bold text-base">𝕏</span> Share to Twitter
          </button>
          <button
            onClick={() => share('https://www.tumblr.com/share/link?url=')}
            className="w-full text-left px-4 py-2 text-sm hover:bg-[#ebebeb] transition-colors flex items-center gap-2"
            style={{ color: '#021323' }}
          >
            <span className="font-bold text-base">t</span> Post to Tumblr
          </button>
          <button
            onClick={() => share('https://pinterest.com/pin/create/button/?url=')}
            className="w-full text-left px-4 py-2 text-sm hover:bg-[#ebebeb] transition-colors flex items-center gap-2"
            style={{ color: '#021323' }}
          >
            <span className="font-bold text-base">P</span> Post to Pinterest
          </button>
        </div>
      )}
    </div>
  );
}

export default function Navigation() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'HOME' },
    { href: '/about', label: 'ABOUT' },
    { href: '/work', label: 'WORK' },
    { href: '/contact', label: 'CONTACT' },
    { href: '/blog', label: 'BLOG' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="bg-white">
      <div className="max-w-4xl mx-auto px-4 pt-[50px] pb-[70px] text-center">
        {/* Site title */}
        <h1 className="text-base font-bold mb-10" style={{ color: '#021323' }}>
          <Link href="/" className="hover:opacity-70 transition-opacity">
            Solyd Strategies
          </Link>
        </h1>

        {/* Desktop nav */}
        <nav className="hidden md:block mb-7">
          <ul className="flex justify-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-light transition-opacity ${
                    isActive(link.href)
                      ? 'opacity-100'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                  style={{ color: '#021323' }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social row */}
        <div className="hidden md:flex justify-center items-center gap-4" style={{ color: '#021323' }}>
          <a
            href="http://instagram.com/lydiamoore16"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-60 transition-opacity"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/lydia-moore"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-60 transition-opacity"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <ShareDropdown />
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          style={{ color: '#021323' }}
        >
          <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            {isMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <ul className="flex flex-col gap-3 mb-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block text-sm font-light py-1 transition-opacity ${
                      isActive(link.href) ? 'opacity-100' : 'opacity-60'
                    }`}
                    style={{ color: '#021323' }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex justify-center gap-4" style={{ color: '#021323' }}>
              <a href="http://instagram.com/lydiamoore16" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="https://www.linkedin.com/in/lydia-moore" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <ShareDropdown />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
