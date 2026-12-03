import { Router } from "express";

const authorRouter = Router()

authorRouter.get("/",(req,res)=>{
    res.send("Hello World")
})

authorRouter.get("/:id",(req,res)=>{
    const {id} = req.params
    res.send(id)
})

export {authorRouter}