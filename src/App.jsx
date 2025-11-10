import { useState } from 'react'
import HeaderComponent from './components/HeaderComponent.jsx'
import BottomNav from './components/BottomNav.jsx'
import Landing from './components/Landing.jsx'
import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { NavigationProvider } from './context/NavigationContext.jsx'

function App() {
  return (
    <BrowserRouter>
      <NavigationProvider>
        <div className="app">
          <HeaderComponent />
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/*" element={<Landing />} />
          </Routes>
          <BottomNav />
        </div>
      </NavigationProvider>
    </BrowserRouter>
  )
}

export default App
