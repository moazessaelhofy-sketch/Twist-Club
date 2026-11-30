import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Teams from './components/Teams'
import WhyJoin from './components/WhyJoin'
import Culture from './components/Culture'
import JoinUs from './components/JoinUs'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-dark font-cairo" dir="rtl">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Teams />
        <WhyJoin />
        <Culture />
        <JoinUs />
      </main>
      <Footer />
    </div>
  )
}

export default App
