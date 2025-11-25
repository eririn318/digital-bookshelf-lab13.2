const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Yay. wer are connected to our DB!")
    }catch(error){
        console.log("Oh no, connection to DB failed")
    }
}


module.exports = {connectDB}


// const mongoose = require('mongoose')
// const morgan = require('morgan')
// const express = require('express')
// require('dotenv').config();
// const bookRoutes = require("./routes/bookRoutes")
// const movieRoutes = require("./routes/movieRoutes")

// const app = express()
// app.use(express.json())
// app.use(morgan("dev"))
// const PORT = 4000

// mongoose.connect(process.env.MONGO_URI)
//     .then(() => console.log("Connected to MongoDB"))
//     .then((err) => console.log(err))


// app.get('/', (req, res) => {
//     res.send("Welcome to our Book App")
// })

// app.use("/books", bookRoutes)
// app.use("/movies", movieRoutes)

// app.listen(PORT, ()=> {
//     console.log(`Server is running on port: ${PORT}`)
// })
