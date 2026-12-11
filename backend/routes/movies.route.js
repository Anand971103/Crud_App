import express from "express";
import { MoveIndex, MovieCreate, MovieDelete, MovieUpdate } from "../controllers/movies.controllers.js";

const router=express.Router();
// 

// Crud Functionality of Movies

// For Reading
router.get('/movies',MoveIndex);

// For Add new
router.post('/movies',MovieCreate);

// For Update
router.put('/movies/:id',MovieUpdate);

// For Delete
router.delete('/movies/:id',MovieDelete);


export default router;