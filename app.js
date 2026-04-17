const express = require("express");
const app = express();
const mongoose = require("mongoose");

app.get("/",(req,res)=>{
    res.send("hi im root");
});

//database
const MONGO_URL = "mongodb://127.0.0.1:27017/Rent_Rout";
main().then(()=>{
    console.log("Connected to DB");
})
.catch((err)=>{
    console.log(err);
    
})
async function main(){
    await mongoose.connect(MONGO_URL);
}
app.listen(8000,()=>{
    console.log("Server Listining to Port 8000");
});