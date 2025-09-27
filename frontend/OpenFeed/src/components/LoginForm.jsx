import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { BASE_URL } from '../apiPaths'

const LoginForm = ({setIsOpen}) => {

  const [username,SetUserName] = useState("")
  const [email,SetEmail] = useState("")
  const [password,SetPassword] = useState("")
  const [isSignup, setIsSignup] = useState(false)
  const [error, setError] = useState("")

  const handleOnSubmit= async (e) => {
    e.preventDefault()
    let endpoints = (isSignup) ? "signup" : "login"
    if(isSignup){
      await axios.post(`${BASE_URL}${endpoints}`,{username,email,password})
      .then((res)=>{
        localStorage.setItem("token", res.data.token)
        localStorage.setItem("user", JSON.stringify(res.data.user))
        setIsOpen()
        window.location.reload();
      })
      .catch(data=> setError(data.response?.data?.error))
    }else{
      await axios.post(`${BASE_URL}${endpoints}`,{email,password})
      .then((res)=>{
        localStorage.setItem("token", res.data.token)
        localStorage.setItem("user", JSON.stringify(res.data.user))
        setIsOpen()
        window.location.reload();
      })
      .catch(data=> setError(data.response?.data?.error))
    }
  }

  return (
   <>
      <form className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md mx-auto space-y-6" onSubmit={handleOnSubmit}>
          
        {isSignup && (
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-medium text-gray-700">User Name</label>
            <input
              type="text"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              onChange={(e) => SetUserName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="flex flex-col">
          <label className="mb-2 text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={(e)=> SetEmail(e.target.value)}
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-2 text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={(e)=> SetPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#194a7a] text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          {isSignup ? "Signup" : "Login"} 
        </button>

        {(error!="") && <h3 className='text-red-500'>{error}</h3> }

        <p className="text-center text-sm text-gray-600" onClick={() => setIsSignup(pre => !pre)}>
          {isSignup ? (
            <span>
              Already have an account?{" "}
              <span className="text-[#194a7a] cursor-pointer hover:underline">
                Login
              </span>
            </span>
          ) : (
            <span>
              New user?{" "}
              <span className="text-[#194a7a] cursor-pointer hover:underline">
                Create a new account
              </span>
            </span>
          )}
        </p>

      </form>
   </>
  )
}
export default LoginForm