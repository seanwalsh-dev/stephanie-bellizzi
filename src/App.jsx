// import React from 'react'
import './App.css'
// import beachImage from './assets/beach-sunset-reflection.png'


function HeaderMinimal() {
  return (
    <header className="header-minimal">

  <div className="minimal-brand-container">
    <div className="minimal-divider"></div>

    <div className="minimal-brand">
      <h1>STEPHANIE BELLIZZI</h1>
      <p>THERAPY FOR GROWTH & HEALING</p>
    </div>
  </div>

  <nav className="minimal-nav">
    <a href="#about">About</a>
    <a href="#services">Services</a>
    <a href="#resources">Resources</a>
    <a href="#contact">Contact</a>
  </nav>

  <a href="#contact" className="minimal-button">
    Get in touch
  </a>

</header>
  )
}






export default function App() {
  return (
    <>
    <HeaderMinimal />
    </>
  );
}
