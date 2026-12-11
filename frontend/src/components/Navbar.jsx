
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
      <div className="flex justify-around bg-blue-400 text-amber-50 text-xl p-4 rounded-2xl mx-3 my-2">
        <Link to="/">Home</Link>
        <Link to="/task">Task</Link>
        <Link to="/about">About</Link>
        <Link to="/service">Service</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/ai">AI</Link>
        <Link to="/chat">Chat</Link>
        <Link to="/pdf-chat">PDF Chat</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  )
}

export default Navbar
