const mongoose = require('mongoose')

const connectDB = async() => {
    await mongoose.connect(process.env.CONNECTION_STRING_DB)
    .then(()=> console.log("Database is connected to MongoDb"))
}

module.exports = {connectDB}