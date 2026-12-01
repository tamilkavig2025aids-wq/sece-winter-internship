import React from 'react'
import Students from './components/Students'
import {Button} from '@/components/ui/button'
import Count from './hooks/Count'
import Register from './hooks/Register'
import Users from './hooks/Users'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Task from './pages/Task'

const App = () => {
  let name = "test"
  return (
    <>
        <Navbar/>
        <Routes>
          <Route path="/" Component={Home}/>
          <Route path="/about" Component={About}/>
          <Route path="/service" Component={Service}/>
          <Route path="/contact" Component={Contact}/>
          <Route path="/products" Component={Products}/>
          <Route path="/task" Component={Task}/>
          <Route path="/productDetails/:id" Component={ProductDetails}/>
        </Routes>

       {/*} <div classname="p1-96">App</div> */}
        
        
        
    </>
   
  )
}

export default App