import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import About from './pages/about'
import Contact from './pages/Contact'
import Myprofil from './pages/Myprofil'
import Myappointment from './pages/Myappointment'
import Appointment from './pages/Appointment'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar />
      <Routes>
        <Route   path='/' element={<Home />} />
        <Route   path='/doctors' element={<Doctors />} />
        <Route path='/doctors/:speciality' element={<Doctors />} />

        <Route   path='/login' element={<Login />} />
        <Route   path='/about' element={<About />} />
        <Route   path='/contact' element={<Contact />} />
        <Route   path='/my-profile' element={<Myprofil />} />
        <Route   path='/my-appointment' element={<Myappointment />} />
        <Route   path='/appointment/:docId' element={<Appointment />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App

