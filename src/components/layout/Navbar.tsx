import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center text-white">
        
        <h1 className="font-bold">Fabby</h1>

        <div className="flex gap-6">
          
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-indigo-400" : "hover:text-indigo-400"
            }
          >
            Inicio
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-indigo-400" : "hover:text-indigo-400"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? "text-indigo-400" : "hover:text-indigo-400"
            }
          >
            Proyectos
          </NavLink>

        </div>
      </div>
    </nav>
  )
}

export default Navbar