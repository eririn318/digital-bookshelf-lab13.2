// logic is done here

const Book = require('../models/Book')

// create books files in MongoDB
// createBook

// create new schema in new Book
// if matches push it to 

// GET  http://localhost:4000/
const createBook = async (req, res)=>{
    try{
        const book = await Book.create(req.body)
        res.status(200).json(book)
    }catch(error){
        res.status(400).json({error: error.message})
    }
}
// get all books
//GET http://localhost:4000/books/
const getAllBooks = async (req, res) => {
    try{
        const books = await Book.find()
        res.send(books)
    }catch(error){
        res.status(500).json({error: error.message})
    }
}

// // GET http://localhost:4000/books/69260adb42f80b65a4106883
const getBookById = async (req, res)=> {
    try{
        const book = await Book.findById(req.params.id)
        if (!book) return res.status(404).json({error: "Book not found"})
        res.json(book)
    }catch(error){
        res.status(500).json({error: error.message})
    }
}

const deleteBook = async (req, res)=> {
    try{
        const removeBook = await Book.findByIdAndDelete(req.params.id)
        res.json(`Removed book: ${removeBook.title}`)
    }catch(error){
        res.status(400).json({error: error.message})
    }
}

const updatedBook = async (req, res) => {
    try{
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        if (!updatedBook) return res.status(400).json({error: "Book not found"})
        res.json(updatedBook)
    }
    catch(error){

    }
}
module.exports = {createBook, getAllBooks, getBookById, deleteBook, updatedBook}