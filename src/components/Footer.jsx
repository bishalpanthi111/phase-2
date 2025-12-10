import React from 'react'
export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Bishal Panthi</p>
        <nav className="footer-nav" aria-label="Footer Navigation">
          <a href="/">Home</a>
          <a href="/destinations">Destinations</a>
          <a href="/gallery">Gallery</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </footer>
  )
}
