import React from 'react'
import { Outlet } from 'react-router-dom'

export default function App(){
  return (
    <div style={{fontFamily: 'Segoe UI, Roboto, Arial', padding: 24}}>
      <header>
        <h1>LovelyPDFs</h1>
        <p>Modern PDF tools — scaffold and placeholders</p>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
