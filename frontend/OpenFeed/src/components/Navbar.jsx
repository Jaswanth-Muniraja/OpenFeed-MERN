import React, { useEffect, useState } from 'react'
import Modal from './Modal'
import LoginForm from './LoginForm'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  let token = localStorage.getItem("token")
  let user = JSON.parse(localStorage.getItem("user"))
  const [isLogin, setIsLogin] = useState(token ? true : false)

  useEffect(()=>{
    setIsLogin(token ? true : false)
  },[token])

  function checkLogin(){
    if(token){
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      setIsLogin(false)
      window.location.reload();
    }else{
      setIsOpen(true)
    }
  }

  return (
  <>
    <header className="sticky top-0 z-50 h-[80px] bg-[#476f95] text-white shadow-md">
      <div className="w-full h-full flex items-center justify-between px-8">

        <h1 className="text-2xl sm:text-3xl font-bold tracking-wide cursor-pointer">
          OpenFeed
        </h1>
        
        <nav>
          <ul className="flex space-x-6 sm:space-x-10 text-base sm:text-lg font-medium">
            
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isActive
                      ? "bg-white text-[#194a7a] shadow"
                      : "hover:bg-[#194a7a]"
                  }`
                }
              >
                Home
              </NavLink>
            </li>

            <li onClick={() => !isLogin && setIsOpen(true)}>
              <NavLink
                to={isLogin ? "/myPosts" : "/"}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isLogin && isActive
                      ? "bg-white text-[#194a7a] shadow"
                      : "hover:bg-[#194a7a]"
                  }`
                }
              >
                My Posts
              </NavLink>
            </li>

            <li onClick={() => !isLogin && setIsOpen(true)}>
              <NavLink
                to={isLogin ? "/savedPosts" : "/"}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition ${
                    isLogin && isActive
                      ? "bg-white text-[#194a7a] shadow"
                      : "hover:bg-[#194a7a]"
                  }`
                }
              >
                Saved
              </NavLink>
            </li>

            <li onClick={checkLogin}>
              {isLogin ? (
                <button className="px-2 py-2 bg-white text-[#194a7a] rounded-lg font-medium hover:bg-gray-300 transition">
                  Logout {user?.username}
                </button>
              ) : (
                <button className="px-2 py-2 bg-white text-[#194a7a] rounded-lg font-medium hover:bg-gray-100 transition">
                  Login / Signup
                </button>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>

    {isOpen && (
      <Modal onClose={() => setIsOpen(false)}>
        <LoginForm setIsOpen={() => setIsOpen(false)} />
      </Modal>
    )}
  </>
)

}

export default Navbar
