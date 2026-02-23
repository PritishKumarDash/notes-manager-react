import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { ThemeProvider } from './Contexts/ThemeContext.jsx'
import { NotesProvider } from './Contexts/NotesContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import { TrashProvider } from './Contexts/TrashContext'
import { TaskProvider } from './Contexts/TaskContext'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <ThemeProvider>
    <TrashProvider>
      <TaskProvider>
        <NotesProvider>
          <App />
        </NotesProvider>
      </TaskProvider>
    </TrashProvider>
  </ThemeProvider>
</BrowserRouter>

  
)
