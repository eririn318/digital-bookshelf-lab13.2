const express= require('express')
const {createBook, getAllBooks, getBookById, deleteBook, updatedBook} = require('../controllers/bookController')


const router = express.Router()

// create post method(from server .use)


// from bookController.js
router.post("/",createBook)

// router.get("/")

//GET http://localhost:4000/books/
// to get all books data
router.get("/", getAllBooks)

//router.get("/:id")
// get id# -> http://localhost:4000/books/-> there will be data, copy&paste id#(from postman)
// GET http://localhost:4000/books/69260adb42f80b65a4106883
// to get 1 book by id
router.get("/:id", getBookById)

router.delete("/:id", deleteBook)

// to update book
router.put("/:id", updatedBook)

module.exports = router