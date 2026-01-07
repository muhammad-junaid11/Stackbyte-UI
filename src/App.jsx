import './App.css'
import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import Process from './components/Process'
import Expertise from './components/Expertise'
import MyPosts from './components/MyPosts'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
function App() {

  return (
    <>
    <Navbar/>
    <Hero/>
    <Story/>
    <Process/>
    <Expertise/>
    <MyPosts/>
    <ContactSection/>
    <Footer/>
    </>
  )
}

export default App
