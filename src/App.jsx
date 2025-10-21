import { useState } from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import List from './Components/List'
import {Routes,Route} from 'react-router'


import './App.css'

function App() {
  

  return (
    <>
    <Navbar/>
   <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/List/:data'element={<List/>}></Route>
   </Routes>
    </>
  )
}

export default App
