

// Session Init I)
require('dotenv').config(); 
const mongoose = require('mongoose'); 















// Session Init II)
async function main() {
  await mongoose.connect(process.env.MONGO_URI); 
  console.log('✅ Connected to MongoDB via Mongoose!');
}

main(); //calling 'main' function