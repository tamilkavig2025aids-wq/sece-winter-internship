import React from 'react'
import Students from './components/Students'
import { Button } from '@/components/ui/button'
import Count from './hooks/Count'
import Register from './components/Register'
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
import Login from './components/Login'
import AIChat from './pages/AIChat'
import SocketDemo from './SocketDemo'
import Chat from './components/Chat'
import PDFChat from './pages/PDFChat'

const App = () => {
  let name = "test"

  return (
    <>
      <Navbar />
      <SocketDemo />

      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/about" Component={About} />
        <Route path="/service" Component={Service} />
        <Route path="/contact" Component={Contact} />
        <Route path="/task" Component={Task} />
        <Route path="/chat" Component={Chat}/>
        <Route path="/login" Component={Login} />
        <Route path="/pdf-chat" Component={PDFChat} />
        <Route path="/ai" Component={AIChat} />
        <Route path="/register" Component={Register} />
        <Route path="/products" Component={Products} />
        <Route path="/productDetails/:id" Component={ProductDetails} />
      </Routes>
      
    </>
  )
}

export default App