const mongoose=require("mongoose");

async function databaseConnection(){
    await mongoose.connect("mongodb+srv://Ganesh:Ganesh1805@nodejs.x1x4krg.mongodb.net/?appName=Nodejs")
    .then(()=>{
        console.log("Database connected succesfully");
    }).catch((err)=>{
        console.log(err);
    })
}

module.exports=databaseConnection;