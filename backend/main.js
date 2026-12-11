import express from "express";
import movieRoutes from "./routes/movies.route.js";
const app=express();
const PORT=3000;

app.get('/',(req, res)=>{
    res.send("Hello World");
})

app.use("/movies",movieRoutes)

app.listen(PORT,()=>{console.log(`Local Host is Running in http://localhost:${PORT}`)});