function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white flex items-center justify-center">
      
      <div className="text-center space-y-6 max-w-2xl px-4">

        <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
          Fabby
        </h1>

        <p className="text-slate-400 text-xl">
          Frontend Developer construyendo experiencias modernas
        </p>

        <div className="flex justify-center gap-4 pt-6">
          
          <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-medium transition-all duration-300 hover:scale-105">
            Ver proyectos
          </button>

          <button className="px-6 py-3 border border-slate-600 hover:border-slate-400 rounded-lg font-medium transition">
            Contacto
          </button>

        </div>

      </div>

    </section>
  )
}

export default Hero