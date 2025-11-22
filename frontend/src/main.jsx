import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Tools from './pages/Tools'
import ToolDetail from './pages/ToolDetail'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Tools />} />
        </Route>
        <Route path="/tool/:toolName" element={<App /> }>
          <Route index element={<ToolDetail/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
