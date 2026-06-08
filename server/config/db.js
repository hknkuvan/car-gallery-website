const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod = null;

const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;
    
    // Try to connect to regular MongoDB first
    try {
      const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (err) {
      console.log('Local MongoDB connection failed. Starting in-memory MongoDB Server for demo...');
    }

    // Fallback to Memory Server
    mongod = await MongoMemoryServer.create();
    uri = mongod.getUri();
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Memory Server Connected: ${uri}`);
    
    // Automatically seed if using memory DB (since it starts empty)
    if (process.env.NODE_ENV !== 'seed') {
      console.log('Automatically seeding in-memory database...');
      const { seedDB } = require('../seed/seed');
      await seedDB(true); // true means silent mode
    }

  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
