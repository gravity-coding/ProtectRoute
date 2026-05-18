import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/routes/ProtectedRoute'

const App = () => { 
  const [isAuth, setIsAuth] = useState(false);

  useEffect(()=>{
    const auth = localStorage.getItem("isAuth");

    if(auth === "true"){
      setIsAuth(true);
    }
  }, [])
  return (
   <>
   <Navbar isAuth={isAuth} setIsAuth={setIsAuth}/>
    <Routes>
      <Route path='/' element={<Home/>}/>

      <Route path='/login' element={<Login setIsAuth={setIsAuth}/>}/>

      <Route path='/dashboard' element={<ProtectedRoute isAuth={isAuth}>
        <Dashboard/>
      </ProtectedRoute>}/>
    </Routes>
   </>
  )
}

export default App
