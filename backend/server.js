const express = require('express')
const { connectDB } = require('./config/connectionDB')
const app = express()
const dotenv  = require('dotenv').config()
const cors = require('cors')
connectDB()

const PORT = process.env.PORT || 3000
app.use(express.json())
app.use(express.static('public'))
app.use(cors())

app.use('/', require('./routes/user'));
app.use('/home', require('./routes/post'));

app.listen(PORT, (err)=>{
    console.log(`app is listening at port : ${PORT}`)
})
