const express = require('express')
const { getAllPosts, getPost, addPost, editPost, deletePost, upload } = require('../controllers/postController')
const verifyToken = require('../middleware/auth')
const router = express.Router()

router.get('/', getAllPosts) // get all posts 
router.post('/', upload.single('file'), verifyToken, addPost) // Create a post
router.get('/:id', getPost) // Read a post
router.put('/:id',upload.single('file'), verifyToken, editPost) // Update a post
router.delete("/:id",deletePost) // Delete a post

module.exports = router