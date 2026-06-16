import bodyParser from "body-parser";
import express from "express";
import database from "./config/database.js";
import studentRouter from "./routes/StudentRoutes.js";

const port = 8083

const app = express()

app.use(bodyParser.urlencoded())
app.use('/',studentRouter);

app.listen(port,(error)=>{
    if(!error){
        console.log("Server start");
        console.log("http://localhost:"+port);
    }
})