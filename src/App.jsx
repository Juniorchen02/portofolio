import Navbar from "./components/navbar/Navbar"

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar />

      {/* Navbar akan di sini */}
      <nav className="p-4 bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">Portofolio Saya</h1>
          <ul className="flex gap-4">
            <li><a href="#home" className="hover:text-blue-600">Home</a></li>
            <li><a href="#about" className="hover:text-blue-600">About</a></li>
            <li><a href="#projects" className="hover:text-blue-600">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 min-h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden">

        {/* Background Decoration */}
        <div className="absolute inset-0 bg-grid-pattern -z-20"></div>
        <div className="glow-blob top-0 left-1/2 -translate-x-1/2 bg-blue-500/20"></div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-6 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Open to Work & Projects
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 max-w-4xl leading-tight">
          Membangun Solusi Digital yang <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Berdampak.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
          Saya seorang Fullstack Developer yang fokus menciptakan aplikasi web yang cepat, scalable, dan enak digunakan (seperti ERP & Dashboard).
        </p>

        {/* Buttons Group */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="#projects" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1">
            Lihat Karya Saya
          </a>
          <a href="#contact" className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-semibold transition-all hover:border-slate-300">
            Hubungi Saya
          </a>
        </div>

        {/* Tech Stack Marquee (Optional Visual) */}
        <div className="mt-16 pt-8 border-t border-slate-200/60 w-full max-w-4xl">
          <p className="text-sm text-slate-400 font-medium mb-4 uppercase tracking-wider">Tech Stack Pilihan</p>
          <div className="flex justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Ganti text ini dengan Icon SVG nanti */}
            <span className="font-bold text-xl">React</span>
            <span className="font-bold text-xl">Tailwind</span>
            <span className="font-bold text-xl">Supabase</span>
            <span className="font-bold text-xl">Vite</span>
          </div>
        </div>
      </section>

      {/* Placeholder untuk section lain */}
      <section id="projects" className="py-20 container mx-auto px-4">
        <h3 className="text-3xl font-bold mb-8">Project Unggulan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card Project Contoh */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
            <h4 className="font-bold text-lg mb-2">Nama Proyek</h4>
            <p className="text-gray-500 text-sm">Deskripsi singkat tentang teknologi yang digunakan (React, Tailwind, dll).</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App