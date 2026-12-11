import React from 'react'
import Navbar from '../Navbar/Navbar'
import Herosection from '../Hero/Herosection'
import Services from '../services/ser'
import Skills from '../Skills/sk'
import Footer from '../Footer/footer'

const Home = () => {
  return (
    <div>
        <Navbar />
        <Herosection />
        <Services />
        <Skills />
        <Footer />
    </div>
  )
}

export default Home
