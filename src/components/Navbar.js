import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Global.css";


function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <Link to="/employees" className="nav-link">
                    Employees
                </Link>
            </div>

            <div className="navbar-right">
                {!token && (
                    <>
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/signup" className="nav-link">Signup</Link>
                    </>
                )}

                {token && (
                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
