 export const MoveIndex=(req, res)=>{
     res.send("getting all the movie list 1");
};

 export const MovieCreate=(req, res)=>{
    //  res.send("New Movie Created");
// Required id, title, description
    console.log(req.body)
    return res.json(req.body)
};
 export const MovieUpdate=(req, res)=>{
     res.send("Upated the Movie");
};

 export const MovieDelete=(req, res)=>{
     res.send("Deleted the movie");
};