import React, { useEffect, useState } from 'react';
import { Navbar, NavbarBrand } from 'flowbite-react';
import logo from '../../images/logo.webp';
import { Button } from "flowbite-react";
import btnlogo from '../../images/envato_logo.webp';

const linkClass =
  'text-lg font-medium  transition-all duration-300 text-white hover:text-[#1e8a8a] transition-colors';

const SHOW_AFTER = 150;

const Demonavbar = () => { 
  const [sticky, setSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('hero') || document.querySelector('section');
      const bottom = hero ? hero.getBoundingClientRect().bottom : 0;
      setSticky(!!hero && bottom <= -SHOW_AFTER);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes navSlideDown {
          from { transform: translateY(-100%); }
          to   { transform: translateY(0); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .nav-slide-down { animation: navSlideDown 0.4s ease-out; }
        }
      `}</style>

      <header
        className={`inset-x-0 top-0 z-50 px-4 ${
          sticky ? 'nav-slide-down fixed pt-0' : 'absolute pt-4'
        }`}
      >
        <div
          className={`w-full px-5 sm:px-8 ${
            sticky
              ? 'rounded-b-2xl bg-[#0c1e21]'
              : 'border-b border-dashed border-white/10 bg-transparent'
          }`}
        >
          <Navbar fluid className="bg-transparent px-7 py-5 sm:px-0">
            <NavbarBrand href="/">
              <img src={logo} className="mr-3 h-9 sm:h-11" alt="Bexon Logo" />
            </NavbarBrand>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="/" className={linkClass}>Demos</a>
              <a href="/about" className={linkClass}>Inner Pages</a>
              <a href="/services" className={linkClass}>Features</a>
              <a href="/projects" className={linkClass}>Testimonials</a>
            </div>

            <div className="flex items-center gap-4 md:order-2">
         
              <Button 
                as="a"
                href="https://themeforest.net/"
                target="_blank"
                rel="noopener noreferrer"
                pill
                className="hidden sm:flex group border-0 bg-amber-50 px-5 py-6 text-lg font-semibold text-neutral-900 transition-all duration-300 hover:bg-lime-300 focus:ring-lime-300"
              >
                <span className="flex items-center gap-2">
                  Buy now on <img src={btnlogo} alt="logo" className="transition-all duration-300 group-hover:brightness-0" />
                </span>
              </Button>
              
              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center p-2 text-white rounded-lg md:hidden hover:bg-white/10 focus:outline-none"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </Navbar>

          {/* Mobile Dropdown Menu*/}
          {mobileMenuOpen && (
            <div className="md:hidden flex flex-col gap-4 pb-6 pt-4 px-4 bg-[#0c1e21] rounded-2xl border border-white/10 mt-2 shadow-2xl">
              <a href="/" className={linkClass}>Demos</a>
              <a href="#about" className={linkClass}>Inner Pages</a>
              <a href="#services" className={linkClass}>Features</a>
              <a href="#projects" className={linkClass}>Testimonials</a>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Demonavbar;