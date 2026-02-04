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
      <section id="home" className="h-[80vh] flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-5xl font-extrabold mb-4">
          Halo, Saya <span className="text-blue-600">Developer</span>
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl">
          Membangun solusi web modern yang cepat, responsif, dan user-friendly.
        </p>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
          Lihat Proyek
        </button>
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