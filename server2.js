const express=require('express')
const app=express()
const port=3000
app.get("/",function(req,res) {
    res.send("Hello Node.js Server");
});
app.get("/profile",function(req,res) {
    res.send("길동이의 프로필>경력");
});
app.listen(port, function() {
    console.log(">>>>>> http://localhost:"+port);
});