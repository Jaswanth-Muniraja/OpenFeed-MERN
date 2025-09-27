import React from 'react'
import { Link, useLoaderData, useNavigate, useParams } from 'react-router-dom'
import { MdBookmark } from "react-icons/md";
import { API_PATHS, BASE_URL } from '../apiPaths';
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';
import Modal from './Modal';
import LoginForm from './LoginForm';

const AllPosts = () => {
  const getAllPosts = useLoaderData()
  const [allPosts, setAllPosts] = useState()
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  let path = window.location.pathname === "/myPosts" ? true : false
  let token = localStorage.getItem("token")
  const [isLogin, setIsLogin] = useState(token ? true : false)

  const user = JSON.parse(localStorage.getItem("user"))
  const userId = user?._id || "guest"
  let saveItems = JSON.parse(localStorage.getItem(`save_${userId}`)) ?? []
  const [isSavedItem, setIsSavedItem] = useState(false)

  useEffect(()=>{
    setAllPosts(getAllPosts)
    setIsLogin(token ? true : false)
  },[getAllPosts, token])
  
  const handleDelete = async (id) => {
    await axios.delete(`${BASE_URL}${API_PATHS.add_post}/${id}`)
    .then(()=>{
      navigate("/myPosts")
    })
    setAllPosts(getAllPosts => getAllPosts.filter(post => post._id !== id))
    let filterItem = saveItems.filter(post => post._id !== id)
    localStorage.setItem("save", JSON.stringify(filterItem))
  }

  const saveItem = (item) => {
    let filterItem = saveItems.filter(post => post._id !== item._id)
    saveItems = saveItems.filter(post => post._id === item._id).length === 0 ? [...saveItems, item] : filterItem
    localStorage.setItem(`save_${userId}`, JSON.stringify(saveItems))
    setIsSavedItem(pre => !pre)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {
        getAllPosts?.map((item, index) => {
          const postDate = new Date(item.updatedAt || item.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })

          return (
            <div
              key={index}
              className="bg-[#a3b7ca] rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
            >
            
              <Link to={`/post/${item._id}`}>
              <img
                src={`${BASE_URL}images/${item.image}`}
                alt={item.title}
                className="w-full h-40 object-cover"
              />

              </Link>
                <div className="p-4">
                  <div className="font-semibold text-lg mb-1">{item.title}</div>

                  <div className="flex justify-between items-center text-sm text-gray-700">
                    <span>{postDate}</span>
                    <div className='flex justify-between items-center'>
                      { (path) ? <div className='flex justify-between items-center'>
                        <Link className='hover:text-[#194a7a]' to= {`/editPost/${item._id}`}>
                          <FaEdit size={22} />
                        </Link>
                        <button className='ml-5 hover:text-red-600' onClick={() => handleDelete(item._id)}>
                          <MdDeleteForever size={22} />
                        </button>
                        </div> : 
                      // <button className="" onClick={()=> saveItem(item)}>
                      <div onClick={() => !isLogin && setIsOpen(true)}>
                      {isLogin && (<MdBookmark  className='cursor-pointer' onClick={()=> saveItem(item)} size={22} style={{ color: (saveItems.some(res => res._id === item._id)) ? "red" : ""}} />)}
                      {!isLogin && (<p className='text-blue-900 hover:cursor-pointer hover:underline' >Login to Save</p>)}
                      </div>
                      // </button>
                      }
                    </div>
                  </div>
                </div>
              </div>
            )
        })
      }
      {isOpen && (
      <Modal onClose={() => setIsOpen(false)}>
        <LoginForm setIsOpen={() => setIsOpen(false)} />
      </Modal>
      )}
    </div>
  ) 
  
}

export default AllPosts