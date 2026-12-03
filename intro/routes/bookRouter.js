import e, { Router } from "express";

const bookRouter = Router()



bookRouter.get("/",(req,res)=>{
    res.send("Book Routers")
})

bookRouter.get("/:id", (req, res)=>{
    const {id} = req.params
    res.send(id)
})

bookRouter.get("/{*splats}", (req,res)=>{
    res.send("The error has occured")
})



export {bookRouter}