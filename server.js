// importing
const express = require('express')
const { connectDB }= require('./db/connection')
const dotenv = require('dotenv')
const bookRoutes = require("./routes/bookRoutes")
const morgan = require('morgan')

dotenv.config()
connectDB()

const app = express()
const PORT = 4000


//Middleware
//to POST http://localhost:4000/books in postman
app.use(express.json())
app.use(morgan("dev"))

// GET http://localhost:4000/ in postman
app.get('/',(req,res)=>{
    res.send("Welcome to our book app! Make your yourself at home")
})

// GET http://localhost:4000/books
// use bookRoutes to routes file"bookRoutes"
app.use("/books", bookRoutes)


app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`)
})