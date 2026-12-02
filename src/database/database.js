const mongoose = require('mongoose');

const DATABASE_URL = 'mongodb+srv://marufjonziyodullayev72_db_user:taskuser12345@cluster0.ryijznu.mongodb.net/crud';

async function connectDatabase(){
    try {
        await mongoose.connect(DATABASE_URL);
        console.log('Database connected');
    } catch (error) {
        console.log('something went wrong', error);
        process.exit(1);
    }
}

module.exports = { connectDatabase };