// src/components/Navbar.jsx
const Navbar = () => {
  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md shadow-sm z-50 transition-all duration-300">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent cursor-pointer">
          Riko<span className="text-slate-800">Dev.</span>
        </div>

        {/* Menu Desktop */}
        <ul className="hidden md:flex gap-8 font-medium text-slate-600">
          {['Home', 'About', 'Projects', 'Contact'].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="hover:text-blue-600 transition-colors">
                {item}
              </a>
            </li>
          ))}
        </ul>
        
        {/* Tombol Mobile Menu (Placeholder) */}
        <button className="md:hidden text-slate-700">☰</button>
      </div>
    </nav>
  );
};

export default Navbar;