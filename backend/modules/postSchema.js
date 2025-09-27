const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    title : {
        type:String,
        required:true
    },
    link : {
        type:String,
        required:true
    },
    description : {
        type:String,
        required:true
    },
    image : {
        type:String
    },
    createdBy:{
        type : mongoose.Schema.Types.ObjectId,
        ref: "Users"
    }
},{timestamps:true});

module.exports = mongoose.model('Posts', postSchema);