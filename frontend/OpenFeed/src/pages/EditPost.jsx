import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { API_PATHS, BASE_URL } from '../apiPaths'

export default function EditPost() {
    const [postData, setPostData] = useState({})
    const navigate = useNavigate()
    const {id} = useParams()

    useEffect(()=> {
        const getData = async () => {
            await axios.get(`${BASE_URL}${API_PATHS.edit_post}/${id}`)
            .then(response => {
                let res = response.data
                // console.log(res)
                setPostData({
                    title : res.title,
                    link : res.link,
                    description : res.description,
                    image : res.image
                })
            })
        }
        getData()
    },[])

    const onHandleChange = (e) => {
        let val = (e.target.name === "file") ? e.target.files[0] : e.target.value
        setPostData(pre => ({ ...pre, [e.target.name]: val }))
    }

    const onHandleSubmit = async (e) => {
        e.preventDefault()
        // console.log(postData)
        await axios.put(`${BASE_URL}${API_PATHS.edit_post}/${id}`, postData, {
            headers:{
                'Content-Type':'multipart/form-data',
                'authorization':'bearer '+localStorage.getItem("token")
            }
        })
        .then(() => navigate("/myPosts"))
    }
   
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
        <form
          className="bg-white/90 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-full max-w-lg space-y-6 border border-blue-200"
          onSubmit={onHandleSubmit}
        >
          <h2 className="text-2xl font-bold text-center text-[#194a7a]">
            Edit Post
          </h2>
          <p className="text-sm text-gray-500 text-center">
            Update your title, link, description, or image
          </p>
        

          <div className="flex flex-col">
            <label className="mb-2 text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              name="title"
              value={postData.title}
              onChange={onHandleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="Edit title"
              required
            />
          </div>


          <div className="flex flex-col">
            <label className="mb-2 text-sm font-medium text-gray-700">Link</label>
            <input
              type="text"
              name="link"
              value={postData.link}
              onChange={onHandleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="Edit link"
              required
            />
          </div>


          <div className="flex flex-col">
            <label className="mb-2 text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              value={postData.description}
              onChange={onHandleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition h-24 resize-none"
              placeholder="Edit description"
              required
            />
          </div>


          <div className="flex flex-col">
            <label className="mb-2 text-sm font-medium text-gray-700">Image</label>
            <input
              type="file"
              name="file"
              onChange={onHandleChange}
              className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer bg-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#194a7a] file:text-white hover:file:bg-blue-700 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#194a7a] text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-lg"
          >
            Save Changes
          </button>
          
        </form>
      </div>
    );
}