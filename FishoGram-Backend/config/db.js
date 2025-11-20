const mongoose = require('mongoose');

async function configureDb() {
    try {
        mongoose.connect(process.env.DB_URL);
        console.log('connected to DB');
        
    } catch (err) {
      
        console.log('Error Connecting to DB ',err.message);
        
    }
    
}

module.exports = configureDb;