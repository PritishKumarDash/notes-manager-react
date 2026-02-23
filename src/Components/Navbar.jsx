import React from 'react'
import { useTheme } from '../Contexts/ThemeContext'
import { NavLink } from 'react-router-dom';


function navbar() {

    const { theme, toggleTheme } = useTheme();

  return (
    <nav  className={`flex items-center justify-between px-8 py-6 transition-colors duration-500 backdrop-blur shadow-lg
      ${theme === "light" ? "bg-white" : "bg-slate-800"}`}>

      <div className='flex gap-2 items-center'>
        <span className='hover:scale-150 text-2xl'>🧠</span>
        <h2 className={`text-2xl font-semibold tracking-wide
          ${theme === "light" ? "text-slate-900" : "text-slate-200"}`}>Smart Notes</h2>
      </div>

      <ul className='flex gap-10 font-medium text-lg'>
    <NavLink
    to="/"
    className={({ isActive }) =>
      `cursor-pointer transition hover:scale-110 hover:text-emerald-400 ${
        isActive
          ? "text-emerald-400"
          : theme === "light"
          ? "text-slate-900"
          : "text-slate-200"
      }`
    }
  >
    Notes
  </NavLink>

  <NavLink
    to="/tasks"
    className={({ isActive }) =>
      `cursor-pointer transition hover:scale-110 hover:text-emerald-400 ${
        isActive
          ? "text-emerald-400"
          : theme === "light"
          ? "text-slate-900"
          : "text-slate-200"
      }`
    }
  >
    Tasks
  </NavLink>

  <NavLink
    to="/folder"
    className={({ isActive }) =>
      `cursor-pointer transition hover:scale-110 hover:text-emerald-400 ${
        isActive
          ? "text-emerald-400"
          : theme === "light"
          ? "text-slate-900"
          : "text-slate-200"
      }`
    }
  >
    Folders
  </NavLink>

  <NavLink
    to="/insights"
    className={({ isActive }) =>
      `cursor-pointer transition hover:scale-110 hover:text-emerald-400 ${
        isActive
          ? "text-emerald-400"
          : theme === "light"
          ? "text-slate-900"
          : "text-slate-200"
      }`
    }
  >
    Insights
  </NavLink>

  <NavLink
    to="/trash"
    className={({ isActive }) =>
      `cursor-pointer transition hover:scale-110 hover:text-emerald-400 ${
        isActive
          ? "text-emerald-400"
          : theme === "light"
          ? "text-slate-900"
          : "text-slate-200"
      }`
    }
  >
    Trash
  </NavLink>
</ul>


      <div className='flex items-center gap-3'>
        <button onClick={toggleTheme}
        className={`relative w-14 h-8 rounded-full transition-colors duration-500 ${theme === "dark" ? "bg-slate-800" : "bg-slate-200"}`}
        >
          <span
          className={`absolute top-1 left-1 w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-500 
            ${theme === "dark" ? "translate-x-6 bg-slate-900 text-white" : "bg-white text-slate-800"}`}
          >{theme === "dark" ? "🌙" : "☀️"}</span>
        </button>
      </div>

    </nav>
  )
}

export default navbar
