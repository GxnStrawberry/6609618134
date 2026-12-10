import { useLocation ,Link } from "react-router-dom";
import React from 'react'
import './Navbar.css'


function Navbar() {

    const { pathname } = useLocation();
  return (
    <header className="navbar">
        <div className="navbar-inner">
            <div className="navbar-card" >
            <span className="logo-card" aria-hidden="true"></span>
            <span className="title-card">ระบบจัดเก็บข้อมูลอาหารสำเร็จรูป</span>
            </div>
            

            <div className="menu-navbar">
                <Link className="Link-btn" to='/foods' >รายการอาหาร</Link>
                <Link className="Link-btn" to="/foods/new" >เพิ่มอาหาร</Link>
            </div>

        </div>
        
        

    </header>
   
  )
}

export default Navbar ; 
