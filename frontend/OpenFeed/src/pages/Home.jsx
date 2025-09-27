import React from 'react'
import AllPosts from '../components/AllPosts'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react';
import Modal from '../components/Modal';
import LoginForm from '../components/LoginForm';

const Home = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false)

  const addPost = ()=>{
    let token = localStorage.getItem("token")
    if(token){
       navigate('/addPost')
    }else{
      setIsOpen(true);
    }
  }

  return (
    <>
      <main className="bg-[#d1dbe4] flex flex-col min-h-screen relative">

        <div className="flex-1 p-6">
          <div className="bg-[#a3b7ca] rounded-2xl shadow-md p-8 text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome to <span className="text-[#194a7a]">OpenFeed</span>
            </h1>
            <p className="text-gray-600">
              A place to share your posts, explore new ideas.
            </p>
          </div>

          <div className="left-10 mb-6">
            <button
              onClick={addPost}
              className="px-6 py-2 bg-[#194a7a] text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            >
              + Add Post
            </button>
          </div>

          <div className="mx-auto">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Latest Posts</h2>
            <AllPosts />
          </div>
        </div>
      </main>

      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <LoginForm setIsOpen={setIsOpen} />
        </Modal>
      )}
    </>
  )

}
export default Home