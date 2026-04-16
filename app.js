const express =require('express')
require('dotenv').config()
const app=express()

app.get("/",(req,res)=>{
    console.log("hii from harsh")
    res.send("bye")
    console.log(process.env.PORT)
})
app.get("/twiter",(req,res)=>{
    console.log("ho thi is me twiter")
    res.send("byeyeyhejhwhjefh")
})
app.get("/youtbe",(req,res)=>{
    console.log("goodn yaar")
})
app.listen(process.env.PORT,()=>{
    console.log(`your backeknd is running on ${process.env.PORT}`)
} )