import { useState } from 'react'

import './App.css'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Reg from './component/Reg'
import Dashboard from './pages/Dashboard'



function App() {


   
  return (
   <BrowserRouter>
      <Routes>
       
          <Route index element={<Login />} />
          <Route path='reg' element={<Reg />} />
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='login' element={<Login />} />
          
        
      </Routes>
    </BrowserRouter>
  )
}

export default App
