import express from "express";
import movieRoutes from "./routes/movies.route.js";
import connectDB from "./lib/db.js";
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Hello World");
});

// Data Understanding MiddleWare
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// Connect DB
connectDB()

app.use("/movies", movieRoutes);

app.listen(PORT, () => {
  console.log(`Local Host is Running in http://localhost:${PORT}`);
});
