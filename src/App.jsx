import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import DockingBay from './components/DockingBay'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <DockingBay />
      </main>
      <Footer />
    </div>
  )
}

export default App
