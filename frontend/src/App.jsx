import React from 'react'
import Register from './components/auth/Register'
import Navbar from './components/Navbar/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router'
import Loging from './components/auth/Loging'
import Home from './components/ai/Home'



const App = () => {
  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Loging />} />
        <Route path='/home' element={<Home />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App