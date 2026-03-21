require('dotenv').config(); // Loads '.env' file so 'process.env.MONGO_URI' is available everywhere in the app.
const express = require('express'); // It imports the 'Express' library
const connectDB = require('./db/connection'); //It imports the 'connectDB' function responsible to initializing the conneciton session from your 'connection.js' file.


const app = express(); // It nitializes 'Express' app, by creating the actual Express application. 
                    // so that all operations - routes, middleware, server start, etc can be applied to the 'app'

// Middleware
app.use(express.json());  // This tells Express to automatically 'parse' incoming 'JSON data' into a 'JavaScript object' and put it in 'req.body'. 
                        // Without this line, 'req.body' comes back as 'undefined' and the CREATE and UPDATE routes break.

// Connect to MongoDB
connectDB(); // This calls the function we imported from 'connection.js' up top, thereby triggering the MongoDB connection.

// Routes
const bookRoutes = require('./routes/bookRoutes');  //Imports your router from 'bookRoutes.js.'
app.use('/api/books', bookRoutes); // It MOUNTS {sets up} your router at /api/books
                                  // this is where that prefix comes from ('/api/books')!  Now every route in 'bookRoutes.js' automatically gets '/api/books' at the end of the URI.

// Start server
const PORT = process.env.PORT || 3000; // This checks if there's a PORT variable in your '.env' file. If not, it defaults to port '3000'.
                                       // IOWs, "hey, use the environment PORT if it exists, else use 3000." 
                                       // This is important for when you deploy to a real server that sets its own PORT variable."
app.listen(PORT, () => { // This starts the server and tells it to listen for incoming requests on port 3000. 
  console.log(`Server is running on port ${PORT}`); // The callback function runs once the server is up and logs the confirmation message.
});
