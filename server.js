require('dotenv').config(); // Loads '.env' file so 'process.env.MONGO_URI' is available everywhere in the app.
const express = require('express'); // It imports the 'Express' library
const connectDB = require('./db/connection'); //It imports the 'connectDB' function responsible to initializing the conneciton session from your 'connection.js' file.


const app = express(); // It nitializes 'Express' app, by creating the actual Express application. 
                    // so that all operations — routes, middleware, server start, etc can be applied to the app

// Middleware
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
const bookRoutes = require('./routes/bookRoutes');
app.use('/api/books', bookRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
