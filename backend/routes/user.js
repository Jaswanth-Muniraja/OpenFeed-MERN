const express = require('express')
const { userSignUp, userLogIn, getUser } = require('../controllers/userController')
const router = express.Router()

router.post('/signup', userSignUp)
router.post('/login', userLogIn)
router.get('/user/:id', getUser)


module.exports = router