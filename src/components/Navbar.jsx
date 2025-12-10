import React, {useState} from 'react'
import { NavLink, Link } from 'react-router-dom'

export default function Navbar(){
  const [open,setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/">WanderCraft</Link>
        <nav className={'main-nav '+(open? 'open':'')}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/destinations">Destinations</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <button className="nav-toggle" aria-expanded={open} aria-label="Toggle navigation"
          onClick={()=>setOpen(!open)}>☰</button>
      </div>
    </header>
  )
}
