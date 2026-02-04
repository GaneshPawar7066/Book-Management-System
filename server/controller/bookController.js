const book=require("../model/book");

const handleBookController=async(req,res)=>{
    try{
        const data=req.body;
        console.log(data);

        if(!data.BookTitle || !data.BookAuthor || !data.Price){
            console.log("All fields are requires...");
            return res.status(400).json({Message:"All fields are required",Success:false})
        }

        const bookdata=await book.insertOne(data);
        if(bookdata){
            // console.log("data added successfully...");
            return res.status(200).json({Message:"Data added successfully",Success:true})
        }
    }catch(err){
        console.log(err);
        return res.status(500).json({Message:err.message,Success:false})
    }
}

const handleBookListController=async(req,res)=>{
    try{
        const bookList=await book.find({});

        if(bookList){
            return res.status(200).json({Message:"Data get Successfully...",
                Success:true,
                BookList:bookList,
                TotalCount:bookList.length});
        }
    }catch(err){
        console.log(err);
        return res.status(500).json({Message:err.message,Success:false});
    }
}

const handleBookDeleteController=async(req,res)=>{
    // res.send("Delete working")
    try{
    const data=req.body;

    const bookdeleted=await book.deleteOne({_id:data.Id})

        if(bookdeleted.acknowledged){
            return res.status(200).json({Message:"Data deleted successfully",Success:true})
        }

    }catch(err){
         console.log(err);
        return res.status(500).json({Message:err.message,Success:false});
    }
}

const handleBookUpdateController=async(req,res)=>{
    try{
        const data = req.body;
        console.log(data);

        const updated = await book.updateOne({_id:data.Id},{$set:data});

        if(updated){
            return res.status(200).json({Message:"Data Updated Successfully...",Success:true})
        }
    }catch(err){
        return res.status(500).json({Message:err.message,Success:false})
    }
}

module.exports = {handleBookController,handleBookListController,handleBookDeleteController,handleBookUpdateController};


//22-12-25
// const handleBookDeleteController=async(req,res)=>{
//     try{
//         const data=req.body;

//         const bookdeleted=await book.deleteOne({id:data.Id})

//         if(bookdeleted.acknowledged){
//             return res.status(200).json({Message:"Data deleted Successfully",Success:true});
//         }


//     }catch(err){
//         console.log(err);
//         return res.status(500).json({message,Success:false})
//     }
// }


