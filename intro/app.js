import express from "express"
import dotenv from "dotenv"

dotenv.config()

const app = express()

app.get("/", (req, res)=>{
    res.send("Hello WOreld")
})

const PORT = process.env.PORT || 3000

app.listen(PORT, (error)=>{
    if (error)
    {
        throw error
    }

    console.log(`The app is running on port ${PORT}`)
})