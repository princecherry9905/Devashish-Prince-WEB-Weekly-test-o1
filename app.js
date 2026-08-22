const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

const connectDB = require("./config/db.js");
const studentRoutes = require("./routes/studentRoutes.js")

dotenv.config();

connectDB();



const app = express();

app.use(cors());
app.use(express.urlencoded({extended:true}))
app.use(express.json());
app.set("view engine","ejs")

app.use("/",studentRoutes);

app.get("/",(req,res)=>{
    res.send("CRUD API is running")
})

const port = 3000;
app.listen(port,() =>{
    console.log(`Server is running on port ${port}`);
    
})
