import express from "express";

const router=express.Router();




// Crud Functionality of Movies

// For Reading
router.get('/movies',(req, res)=>{
     res.send("getting all the movie list 1");
})

// For Add new
router.post('/movies',(req, res)=>{
    res.send("getting all the movie list");
})

// For Update
router.put('/movies/:id',(req, res)=>{
    res.send("getting all the movie list");
})

// For Delete
router.delete('/movies/:id',(req, res)=>{
    res.send("getting all the movie list");
})


export default router;