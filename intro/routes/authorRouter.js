import { Router } from "express";
import getAuthorById  from "../controllers/authorController.js";

const authorRouter = Router()

authorRouter.get("/",(req,res)=>{
    res.send("Hello World")
})

authorRouter.get("/:id",getAuthorById);

export {authorRouter}