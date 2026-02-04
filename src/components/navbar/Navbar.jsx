import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Efek untuk mendeteksi scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ${
        isScrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div
        className={`flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? 'w-[90%] md:w-[70%] bg-white/70 backdrop-blur-md shadow-lg border border-white/40 rounded-full px-6 py-3'
            : 'w-full container px-6 bg-transparent py-2'
        }`}
      >
        {/* --- LOGO --- */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition-transform">
            R
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">
            Riko<span className="text-blue-600">Dev.</span>
          </span>
        </div>

        {/* --- DESKTOP MENU --- */}
        <ul className="hidden md:flex gap-8 items-center">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors relative group"
              >
                {item.name}
                {/* Garis bawah animasi saat hover */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* --- CTA BUTTON & MOBILE TOGGLE --- */}
        <div className="flex items-center gap-4">
          {/* Tombol "Hire Me" hanya muncul di Desktop */}
          <a
            href="#contact"
            className="hidden md:block px-5 py-2 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-slate-800 transition shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Hire Me
          </a>

          {/* Hamburger Menu (Mobile) */}
          <button 
            className="md:hidden text-slate-700 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              // Icon X (Close)
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Icon Hamburger (Menu)
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* --- MOBILE DROPDOWN MENU --- */}
      {/* Muncul saat tombol hamburger diklik */}
      <div 
        className={`absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-100 p-6 md:hidden flex flex-col gap-4 shadow-xl transition-all duration-300 origin-top ${
          isMobileMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 h-0 overflow-hidden'
        }`}
      >
        {navLinks.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="text-lg font-medium text-slate-700 hover:text-blue-600"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {item.name}
          </a>
        ))}
        <a 
          href="#contact"
          className="bg-blue-600 text-white text-center py-3 rounded-xl font-semibold mt-2"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          Hire Me Now
        </a>
      </div>
    </nav>
  );
};

export default Navbar;