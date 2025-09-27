import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './pages/Home'
import MainNavbar from './components/MainNavbar'
import axios from 'axios'
import { BASE_URL, API_PATHS } from './apiPaths'
import AddPost from './pages/AddPost'
import EditPost from './pages/EditPost'
import PostDetails from './pages/PostDetails'
import About from './pages/About'

const getAllPosts = async() => {
  let allPosts = []
  await axios.get(`${BASE_URL}${API_PATHS.get_All_posts}`).then(res => {
    allPosts = res.data;
  })
  return allPosts
}

const getMyPosts = async () => {
  let user = JSON.parse(localStorage.getItem("user"))
  let allMyPosts = await getAllPosts()
  let filteredList =  allMyPosts.filter(item => item.createdBy === user._id)
  return filteredList
}
// const getSavedItems =()=>{
//   return JSON.parse(localStorage.getItem("save"))
// }
const getSavedItems = () => {
  const user = JSON.parse(localStorage.getItem("user"))
  const userId = user?._id || "guest"
  return JSON.parse(localStorage.getItem(`save_${userId}`)) ?? []
}

const getPost=async({params})=>{
  let post;
  await axios.get(`${BASE_URL}${API_PATHS.get_All_posts}/${params.id}`)
  .then(res=>post=res.data)

  await axios.get(`${BASE_URL}${API_PATHS.get_user}/${post.createdBy}`)
  .then(res=>{
    post={...post,email:res.data.email}
  })

  return post
}

const router = createBrowserRouter([
  {path:"/", element:<MainNavbar/>, children:[
    {path:"/", element:<Home/>, loader:getAllPosts},
      {path:"/myPosts", element:<Home/>, loader:getMyPosts},
        {path:"/savedPosts", element:<Home/>, loader:getSavedItems},
          {path:"/addPost", element:<AddPost/>},
            {path:"/editPost/:id", element:<EditPost/>},
              {path:"/post/:id",element:<PostDetails/>, loader:getPost},
                {path:"/about",element:<About/>}

  ]}
])
 
const App = () => {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  
  )
}

export default App