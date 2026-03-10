import React from 'react'
import './Header.css'
import { NavLink } from 'react-router-dom'
import logo from "/logo.svg"
export default function Header() {
  return (
    <header className="header">
      <div className="container header-parent">
        <NavLink style={{textDecoration:'none'}} to={'/index/'}>
            <div className="logo">
          <img src={logo} alt="Clinic Logo" />
          <h1>Life Care</h1>
        </div>
        </NavLink>
        <nav className="nav">
          <NavLink to={'/index/'}>
            Bosh sahifa
          </NavLink>
          <NavLink to={'/services'}>
            Servislar
          </NavLink>

          <NavLink to={'/'}>
            Accountni Tark etish
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
