const express = require("express");
const {handleBookController, handleBookListController,handleBookDeleteController,handleBookUpdateController} = require("../controller/bookController");

const router=express.Router();

router.get("/",(req,res)=>{
    res.send("Router is working...");
});

// adbook
    router.post("/addbook",handleBookController)
    
 // get book list

 router.get("/booklist",handleBookListController);

// deletebook

router.delete("/deletebook",handleBookDeleteController);

// updatebook

router.put("/update",handleBookUpdateController);

// module.exports={handleBookController,handleBookLIstController,handleBookDeleteController}


module.exports=router;