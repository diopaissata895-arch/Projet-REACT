import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './components/Home'
import  Blog from './components/Blog'
import About from './components/About'
import Gallery from './components/Gallery'
import SeConnecter from './components/Seconnecter'
import 'bootstrap/dist/css/bootstrap.min.css'


import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";




function App() {
    return (
        <Router >
            <nav className="navbar navbar-expand navbar-brand m-3">
                <ul className="navbar-nav">
                    <li>
                        <Link className="nav-link" to="/home">Home</Link>
                    </li>

                    <li >
                        <Link className="nav-link" to="/about">About</Link>
                    </li>
                    <li className="nav-item" >
                        <Link className="nav-link" to="/gallery">Gallery</Link>
                    </li>
                    <li className="nav-item" >
                        <Link className='nav-link' to ="/blog">Blog</Link>
                    </li>

                </ul>
            </nav>
            <div className ='container'm-4>

            <Routes>
                <Route path="/home" element={<Home />}/>
                 <Route path="/about" element={<About />}/>
                  <Route path="/gallery" element={<Gallery />}/>
                <Route path="/blog" element={<Blog />}/>
                 

            </Routes>
            </div>
        </Router>
    )
}











export default App
