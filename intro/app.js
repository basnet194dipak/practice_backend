import express from "express"
import dotenv from "dotenv"

import { authorRouter } from "./routes/authorRouter.js"
import { bookRouter } from "./routes/bookRouter.js"

dotenv.config()
const app = express()

app.use("/author{s}", authorRouter)
app.use("/book{s}", bookRouter)

app.get("/", (req, res)=>{
    res.send(req.params.id)
})


app.get("/message{s}/:id",(req,res)=>{
    console.log(req.params.id)
    res.send("message")
})

app.get("/*splats",(request, response)=>{
    response.send("404 not found")
})

app.use((err, req, res, next)=>{
    console.error(err)
    res.status(500).send(err.message)
})

const PORT = process.env.PORT || 3000
 
app.listen(PORT, (error)=>{
    if (error)
    {
        throw error
    }

    console.log(`The app is running on port ${PORT}`)
})