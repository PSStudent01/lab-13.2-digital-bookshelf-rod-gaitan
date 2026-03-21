const express = require('express');  // Imports express
const router = express.Router(); // to create a 'new instance' of a 'router'.
                                // similar to creating a 'new object' from a 'class'
const Book = require('../models/Book'); //Imports the  'Book model' so we can use it to talk to the database.


// Route 1 - Create / POST route ('/api/books') for 1 single book document
router.post('/', async (req, res) => { // creates a POST route...
    try{                                //...while gracefully handling errors....
    const newBook = new Book(req.body) //...where IF it 'imports' the 'Book' model successfully...
    const savedBook = await newBook.save() //... THEN 1)it waits and 2)if the Book' model (newBook) is valid, 3)it saves data to DB...
    res.status(201).json(savedBook) // ...and 4)returns a 201 code (201 = 'Created')- record successfully 'created'!
    } catch (err) { //...ELSE
    res.status(400).json({ message: err.message }) //returns a 400 error code (400 = 'Bad Request')-  record creation 'failed'!  
    }
})

// Route 2 - Read_Fetch_Find / GET route ('/api/books') for an array of book documents 
router.get('/', async (req, res) => {  // creates a GET route...
try {                                    //...while gracefully handling errors....
    const books = await Book.find();    //...where IF it 'finds' the 'Book' model successfully...
    res.status(200).json(books);     //...it returns a 200 code (200 = OK) - ALL records successfully 'found'!
  } catch (error) {                 //...ELSE
    res.status(500).json({ message: error.message }); //returns a 500 error code (500 = 'Internal Server Error') -  NO records not found!  
  }
})

// Route 3 - Read_Fetch_Find / GET route ('/api/books') for 1 single book document
// checks for 2 errors: 1) if not founc
router.get('/:id', async (req, res) => {  // creates a GET route...
try {                                   //...while gracefully handling errors....
    const book = await Book.findById(req.params.id);   //...where IF it 'finds' the 'Book' model successfully..
    if (!book) {                                    //...BUT the specific single book is not valid/found...                                 
      return res.status(404).json({ message: 'Book not found' }); //...it returns a 400 error code (400 = 'Bad request') -  The record was not found!  
    }
    res.status(200).json(book); //...ELSE IF book found, it returns a 200 code (200 = OK) - specific record successfully 'found'!!
  } catch (error) {             //...ELSE
    res.status(500).json({ message: error.message }); //...ELSE returns a 500 error code (500 = 'Internal Server Error') -  The record was not found!  
  }
});


// Route 4 - Update / PUT route (/api/books/:id) for 1 single book document
router.put('/:id', async (req, res) => {   // creates a PUT route...
  try {                                  //...while gracefully handling errors....
    const updatedBook = await Book.findByIdAndUpdate(  //...where IF it 'finds' ....
      req.params.id,  //...the 'Book' model by id successfully...
      req.body,      // ...THEN it replaces its data with what the client sent..
      { new: true }  // ...and then returns the updated version, not the old one... 
      //{returnDocument: 'after'}
    );
    if (!updatedBook) { // however IF the 'updatedBook'...
      return res.status(404).json({ message: 'Book not found' }); //...THEN  404 error code is generated (404 = Not Found)...
    }
    res.status(200).json(updatedBook);  //...ELSE IF 'updatedBook' is valid THEN  200  code is generated (404 = OK)...
  } catch (error) {  //ELSE....
    res.status(500).json({ message: error.message });  // 500 error code is generated (500 = Internal Server Error)
  }
});

// Route 5 - Delete / DELETE route (/api/books/:id) for 1 single book document
router.delete('/:id', async (req, res) => {  // creates a PUT route...
try {                                           //...while gracefully handling errors....
    const deletedBook = await Book.findByIdAndDelete(req.params.id);  //...where IF it 'finds' the 'Book' model by id successfully...
    if (!deletedBook) {   //...but the book happens to be invlaid...
      return res.status(404).json({ message: 'Book not found' }); //...THEN  404 error code is generated (404 = Not Found) along with message: 'Book not found'...
    }
    res.status(200).json({ message: 'Book deleted successfully' });//...ELSE IF the book is valid, THEN it returns a 200 code (200 = OK) - specific record successfully 'found and deleted'!!...
  } catch (error) {  //ELSE....
    res.status(500).json({ message: error.message });  // 500 error code is generated (500 = Internal Server Error)
  }

})

module.exports = router



///////////////////////////////////
// Scrap Notes:
  /*
  // V) Create a user row/document
  const newUser = new User({
    name: 'Alice',
    email: 'alice@email.com',
    age: 28
  });

  // VI) Save the row/document to the database
  await newUser.save();
  console.log('✅ User saved!', newUser);
  */


/*

import express from 'express'

const router = express.Router()

import Note from '../models/Notes.js'
import { authMiddleware } from '../utils/auth.js'
 
// Apply authMiddleware to all routes in this file
router.use(authMiddleware);
 
// GET /api/notes - Get all notes for the logged-in user
// THIS IS THE ROUTE THAT CURRENTLY HAS THE FLAW
router.get('/', async (req, res) => {
  // This currently finds all notes in the database.
  // It should only find notes owned by the logged in user.
  try {
    const notes = await Note.find({});
    res.json(notes);
  } catch (err) {
    res.status(500).json(err);
  }
});
 
// POST /api/notes - Create a new note
router.post('/', async (req, res) => {
  try {
    const note = await Note.create({
      ...req.body,
      // The user ID needs to be added here
    });
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json(err);
  }
});
 
// PUT /api/notes/:id - Update a note
router.put('/:id', async (req, res) => {
  try {
    // This needs an authorization check
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!note) {
      return res.status(404).json({ message: 'No note found with this id!' });
    }
    res.json(note);
  } catch (err) {
    res.status(500).json(err);
  }
});
 
// DELETE /api/notes/:id - Delete a note
router.delete('/:id', async (req, res) => {
  try {
    // This needs an authorization check
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'No note found with this id!' });
    }
    res.json({ message: 'Note deleted!' });
  } catch (err) {
    res.status(500).json(err);
  }
});
 
export default router
*/