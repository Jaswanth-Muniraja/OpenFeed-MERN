import React from 'react'
import { useLoaderData } from 'react-router-dom'
import { BASE_URL } from '../apiPaths'

export default function PostDetails() {
  const post = useLoaderData()
  return (
    <>
      <div className="max-w-3xl mx-auto p-6">
      
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100">

          <div className="flex items-center gap-5 p-5 border-b border-gray-200 bg-blue-50">
            <h5 className="text-[#194a7a] font-semibold">{post.email}</h5>
          </div>

          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{post.title}</h3>
            <img
              src={`${BASE_URL}images/${post.image}`}
              alt={post.title}
              className="w-full h-64 object-cover rounded-lg mb-6 shadow-md"
            />

          
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-blue-600 mb-1">Link</h4>
                <a
                  href={post.link.startsWith("http") ? post.link : `https://${post.link}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#194a7a] hover:underline break-words"
                  >
                  {post.link}
              </a>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-[#194a7a] mb-2">Description</h4>
                <p className="text-gray-700 leading-relaxed">{post.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )

}