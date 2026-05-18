import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({isAuth, setIsAuth}) => {
    const navigate = useNavigate();

    const handleLogout  = () =>{
        setIsAuth(false);

        localStorage.removeItem("isAuth");

        navigate("/login");
    }
  return (
    <nav style={{
        display:"flex",
        gap:"20px",
        padding:"20px",
        background:"#eee"
    }}>
      <Link to="/">Home</Link>
      {
        !isAuth ? (<Link to="/login">Login</Link>) : (<button onClick={handleLogout}>Logout</button>)
      }
      <Link to="/dashboard">Dashboard</Link>
    </nav>
  )
}

export default Navbar
