// console.log("Hii from index")

const express=require("express");
// const app = express();
const databaseConnection = require("./database");
const router = require("./routes/bookRoutes");
const cors=require("cors");

const app=express();

const port=process.env.port || 3000

databaseConnection();

app.use(express.json());
app.use(cors());

app.use("/book",router);
app.get("/",(req,res)=>{- 
    res.send("<h3>hello from express server.........</h3>");
})

app.use("/book",router);

app.listen(port,()=>{
    console.log(`App is listening on port ${port}`);
})