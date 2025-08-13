import {React, useEffect} from 'react';
import AOS from 'aos'
import 'aos/dist/aos.css'
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Project from './components/Project';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
function App() {

  useEffect(()=>{
    AOS.init({
      duration:1000,
    })
  }, [])

  return (
    <>
      <main className="bg-gray-950">
        <Hero/>
        <About/>
        <Skills/>
        <Project/>
        <Certificates/>
        <Contact/>
        <Footer/>
      </main>
    </>
  )
}

export default App
