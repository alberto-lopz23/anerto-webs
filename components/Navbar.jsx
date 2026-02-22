export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-bold tracking-wide cursor-pointer text-white">
          Anerto<span className="text-indigo-400">Webs</span>
        </div>

      
        <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          <li>
            <a href="#features" className="hover:text-indigo-400 transition-colors">Features</a>
          </li>
          <li>
            <a href="#product" className="hover:text-indigo-400 transition-colors">Product</a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-indigo-400 transition-colors">Pricing</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg transition-all active:scale-95 font-medium text-sm">
            Get Started
          </button>
          
          {/* Botón de Menú para Móvil (Solo visual por ahora) */}
          <button className="md:hidden text-white p-2" aria-label="Open Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}