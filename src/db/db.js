const mongoose = require('mongoose');

async function connectdb(){
    try{
        if (process.env.MONGODB_URL) {
            await mongoose.connect(process.env.MONGODB_URL);
            console.log("Connected To Database")
            return;
        }

       
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        await mongoose.connect(uri);
        console.log('Connected to in-memory MongoDB');
    } catch (err){
        console.error('Database connection error:', err);
    }
}

module.exports = connectdb;