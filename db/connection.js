
// Session Init I)
//require('dotenv').config(); 
const mongoose = require('mongoose'); 


// Session Init II)
// try_catch to allow for graceful error handling in case session fails
const connectDB = async () => { 
  try {     // says "hey try the following session init.....
    await mongoose.connect(process.env.MONGO_URI);  // ....use the connection string 'MONGO_URI' to connect 'server.js' app to 'Atlas' and pauses here until connection succeeds or fails, before moving on...
    console.log('MongoDB connected successfully!'); // ...IF connection succeeds, console.log message...
  } catch (error) {   // ...ELSE....
    console.error('MongoDB connection error:', error.message); // ...console.log error message!!!""
    //process.exit(1);  //???????????????????????
  }
};

//main(); //calling 'main' function
connectDB() //calling 'connectDB' function
//module.exports = connectDB;








/* First attempt at session init!!
// Session Init I)
require('dotenv').config(); 
const mongoose = require('mongoose'); 

// Session Init II)
async function main() {
  await mongoose.connect(process.env.MONGO_URI); 
  console.log('✅ Connected to MongoDB via Mongoose!');
}

main(); //calling 'main' function
*/