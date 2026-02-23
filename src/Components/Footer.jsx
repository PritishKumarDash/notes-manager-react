import React from 'react'
import { useTheme } from '../Contexts/ThemeContext'

function Footer() {

    const { theme } = useTheme();

  return (
    <footer className={` w-full mt-auto px-8 py-4 text-lg transition-colors duration-500
    ${theme === "light" ? "bg-slate-100 text-slate-700" : "bg-slate-900 text-slate-300"}`}>
        <div className='flex flex-col md:flex-row items-center justify-between gap-2'>
            <p>
                 © {new Date().getFullYear()} <span className='font-semibold'>
                    Smart Notes
                 </span>
            </p>

            <div className='flex gap-8'>
                <span className='cursor-pointer hover:text-emerald-400 transition'>
                    Privacy
                </span>
                <span className='cursor-pointer hover:text-emerald-400 transition'>
                    Terms
                </span>
                <span className='cursor-pointer hover:text-emerald-400 transition'>
                    Contact
                </span>
            </div>
        </div>
    </footer>
  )
}

export default Footer
