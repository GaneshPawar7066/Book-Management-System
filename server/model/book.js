const express = require("express")
const mongoose = require("mongoose");
const bookSchema=new mongoose.Schema({
    BookTitle:{
        type:String,
        required:true
    },
    BookAuthor:{
        type:String,
        required:true
    },
    Price:{
        type:Number,
        required:true
    },
     PublishDate:{
        type:Date,
        required:false
    },
     Description:{
        type:String,
        required:false
    }
},{timestamps:true})

const book=mongoose.model("Book",bookSchema);

module.exports=book;