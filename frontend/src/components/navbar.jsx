import { NavLink ,Link } from "react-router-dom";
import React from 'react'
import './Navbar.css'


function Navbar() {
  return (
    <header className="navbar">
        <div className="navbar-inner">
            <div className="navbar-card" >
            <span className="logo-card" aria-hidden="true"></span>
            <span className="title-card">ระบบจัดเก็บข้อมูลอาหารสำเร็จรูป</span>
            </div>

            <nav className="menu-navbar">
                <NavLink to='/foods' end className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}>รายการอาหาร</NavLink>
                <NavLink to="/foods/new" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>เพิ่มอาหาร</NavLink>
            </nav>

        </div>

    </header>
   
  )
}

export default Navbar ; 
