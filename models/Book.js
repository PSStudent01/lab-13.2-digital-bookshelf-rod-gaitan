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

/*
// III)  Defines the schema 
const userSchema = new mongoose.Schema({ //  defines exactly what fields a document can have, what types they must be, and what rules they must follow.
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  age:      { type: Number, min: 0, max: 120 },
  isActive: { type: Boolean, default: true },
  createdAt:{ type: Date, default: Date.now }
});

// IV) Compiles 'schema' into a 'model' to actually interact with your 'database'.
const User = mongoose.model('User', userSchema); 
*/