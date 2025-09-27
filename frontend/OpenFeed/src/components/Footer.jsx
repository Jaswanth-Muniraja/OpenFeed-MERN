import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate();
  const about = ()=>{
    navigate('/about')
  } 

  return (
    <footer className="w-full h-[75px] bg-[#7593af] text-blue-900 flex items-center justify-between px-6">
      
      <p className="text-sm">&copy; {new Date().getFullYear()} OpenFeed. All rights reserved.</p>

      <div className="flex space-x-6 text-l ">
        <p onClick={about} className="cursor-pointer hover:text-[#194a7a] hover:underline transition">About</p>
        <a 
          href="mailto:jaswanthjashu1233@gmail.com" 
          className="cursor-pointer hover:text-[#194a7a] hover:underline transition"
        >
          Contact
        </a>
        <p className="cursor-pointer hover:text-[#194a7a] hover:underline transition">Privacy Policy</p>
      </div>
    </footer>
  )
}

export default Footer