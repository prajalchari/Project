const { boolean } = require('joi');
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    mediaFileUrl:String,
    caption:String,
    geoTag:String,
    likes:{
         type:[mongoose.Schema.Types.ObjectId],
        ref:'User'
    },
    comments:{
     userId: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
     },
     text: String,
     createdAt: Date,
    },
    isFlagged:{
        type:boolean,
        default:false
    }

},{timestamps:true});

const Post = new mongoose.model('Post', postSchema); 

module.exports = Post;