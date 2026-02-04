import Navbar from "./components/navbar/Navbar"

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans relative overflow-hidden">
      <Navbar />
      
      {/* --- BACKGROUND ANIMASI --- */}
      {/* Bola cahaya ungu bergerak */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-400/30 rounded-full blur-[100px] animate-blob mix-blend-multiply"></div>
      {/* Bola cahaya biru bergerak */}
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply"></div>
      {/* Bola cahaya pink di bawah */}
      <div className="fixed bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-pink-400/30 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-multiply"></div>
      {/* Grid Pattern Overlay (supaya tetap rapi) */}
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.4] z-[-1]"></div>


      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 min-h-screen flex flex-col justify-center items-center text-center px-4 z-10">
        
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-white/60 text-blue-700 text-sm font-medium mb-8 shadow-sm animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
          </span>
          Open to Work & Projects
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 max-w-4xl leading-tight">
          Membangun Solusi Digital yang <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Berdampak.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
          Saya seorang Fullstack Developer yang fokus menciptakan aplikasi web yang cepat, scalable, dan enak digunakan.
        </p>

        {/* Buttons Group */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="#projects" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1">
            Lihat Karya Saya
          </a>
          <a href="#contact" className="bg-white/80 backdrop-blur-md hover:bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-semibold transition-all hover:border-slate-300 shadow-sm">
            Hubungi Saya
          </a>
        </div>

        {/* Tech Stack Visual */}
        <div className="mt-16 pt-8 border-t border-slate-200/60 w-full max-w-4xl">
          <p className="text-sm text-slate-400 font-medium mb-4 uppercase tracking-wider">Tech Stack Pilihan</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Icon-icon teknologi (Visual placeholder) */}
             <span className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm font-bold text-slate-600 border border-slate-100">React</span>
             <span className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm font-bold text-slate-600 border border-slate-100">Tailwind</span>
             <span className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm font-bold text-slate-600 border border-slate-100">Supabase</span>
             <span className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm font-bold text-slate-600 border border-slate-100">Vite</span>
          </div>
        </div>
      </section>

      {/* Placeholder Section Lain */}
      <section id="projects" className="py-20 container mx-auto px-4 z-10 relative">
        {/* Isi section project tetap sama */}
      </section>
    </div>
  )
}

export default App