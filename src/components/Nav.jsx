import React from "react"
import Logo from "../logo.png"
import { MdSpaceDashboard } from "react-icons/md";
import { SiGoogleforms } from "react-icons/si";

const Nav = () => {
    return (
        <div className="nav">
            <div className="logo-container">
                <img src={Logo} alt="" srcset="" />
            </div>
            <div className="nav-cont">
                <div className="nav-cont-option">
                    <SiGoogleforms /> APPROVAL FORM
                </div>
                <div className="nav-cont-option">
                    <MdSpaceDashboard /> DASHBOARD
                </div>
            </div>
            <div className="nav-cont">
            </div>
        </div>
    )
}

export default Nav;