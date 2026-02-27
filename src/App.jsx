import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import HeroSection from './components/Herosection'

function App() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <HeroSection />
      {/* Filler content so scroll works */}
      <section className="h-screen flex items-center justify-center">
        <p className="text-white/20 text-2xl tracking-widest uppercase">More Content Below</p>
      </section>
    </main>
  )
}

export default App
