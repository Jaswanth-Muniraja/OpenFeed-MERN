const Posts = require("../modules/postSchema")
const multer  = require('multer')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images')
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.fieldname
    cb(null, filename)
  }
})
const upload = multer({ storage: storage })


const getAllPosts = async (req,res) => {
    try{
        const posts = await Posts.find()
        return res.json(posts)
    }catch(err){
        return res.status(404).json({message:"Error"})
    }
}

const getPost = async (req,res) =>{
    try{
        const post = await Posts.findById(req.params.id)
        if(post){
            return res.json(post)
        }else{
            return res.status(400).json({message:"Post not found"})
        }
    }catch(err){
        return res.status(404).json({message:"Error"})
    }
}

const addPost = async (req,res) =>{
    const {title, description, link, image } = req.body;
    if(!title || !description || !link){
       return res.status(400).json({message: "Required fields can't be empty"})
    }
    try{
        const newPost = await Posts.create({
            title, description, link, image:req.file.filename, createdBy : req.user.id
        })
        return res.json(newPost)
       
    }catch(err){
        return res.status(404).json({message:"Error"})
    }
}

const editPost = async (req,res) =>{
    const {title, description, link, image } = req.body;
    try{
        const post = await Posts.findById(req.params.id)
        
        if(post){
            let updatedImage = req.file?.filename ? req.file.filename : post.image 
            await Posts.findByIdAndUpdate(req.params.id,{...req.body, image:updatedImage},{new:true})
            return res.json({title, description, link, image })
        }else{
            return res.status(400).json({message:"Post not found"})
        }
    }catch(err){
        return res.status(404).json({message:"Error"})
    }
}

const deletePost = async (req,res) =>{
    try{
        const post = await Posts.findById(req.params.id)
        if(post){
            await Posts.findByIdAndDelete(req.params.id)
            return res.status(200).json({message : "Post deleted Successfully" })
        }else{
            return res.status(400).json({message:"Post not found"})
        }
    }catch(err){
        return res.status(404).json({message:"Error"})
    }
}

module.exports = {getAllPosts, getPost , addPost, editPost, deletePost, upload};