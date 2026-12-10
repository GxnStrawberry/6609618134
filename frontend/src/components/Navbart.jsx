import { useLocation ,Link ,NavLink} from "react-router-dom";
import React from 'react'
import './Navbart.css'


function Navbart() {

    const { pathname } = useLocation();
  return (
    <header className="navbar">
        <div className="navbar-inner">
            <div className="navbar-card" >
            <span className="logo-card" aria-hidden="true"></span>
            <span className="title-card">ระบบจัดเก็บข้อมูลอาหารสำเร็จรูป</span>
            </div>
            

            <div className="menu-navbar">
                <NavLink className="Link-btn" to='/foods' >รายการอาหาร</NavLink>
                <NavLink className="Link-btn" to="/foods/new" >เพิ่มอาหาร</NavLink>
            </div>

        </div>
        
        

    </header>
   
  )
}

export default Navbart ; 
