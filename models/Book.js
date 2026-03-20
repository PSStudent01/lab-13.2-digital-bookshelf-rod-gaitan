const mongoose = require('mongoose'); 

// III)  Defines the schema 
const bookSchema = new mongoose.Schema({
    title: {type: String, required: true},
    author: {type: String, required: true},
    isbn: {type: String, unique: true},
    publishedDate: {type: Date},
    inStock: {type: Boolean, default: true}
})


// IV) Compiles 'schema' into a 'model' to actually interact with your 'database'.
const Book = mongoose.model('Book', bookSchema)

module.exports = Book;

