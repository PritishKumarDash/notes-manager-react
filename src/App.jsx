import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useTheme } from './Contexts/ThemeContext'
import Navbar from "./Components/Navbar"
import Footer from './Components/Footer'
import NotesPage from './Components/NotesPage'
import FolderPage from './Components/FolderPage'
import { Routes, Route } from 'react-router-dom'
import TaskContent from './Components/Tasks/TaskContent'
import TrashContent from './Components/TrashContent'
import { useTrash } from "./Contexts/TrashContext";
import Insights from './Components/Insights'


function App() {
  const [count, setCount] = useState(0)
  return(
    <>
    
      <Navbar />
      <Routes>
        <Route path='/' element={<NotesPage />}/>
        <Route path='/folder' element={<FolderPage />}/>
        <Route path='/tasks' element={<TaskContent />}/>
        <Route path="/trash" element={<TrashContent />} />
        <Route path='/insights' element={<Insights />} />
      </Routes>
       
      <Footer />
      
    </>
  )
}

export default App
