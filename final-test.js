require('dotenv').config();
console.log('ÔøΩÔøΩ MONGODB CONNECTION TEST\n');

// Extract and mask connection string for debugging
const uri = process.env.MONGODB_URI || '';
const maskedURI = uri.replace(/:[^:@]+@/, ':****@');
console.log('Connection String:', maskedURI);

const mongoose = require('mongoose');

// Set connection options
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  retryWrites: true,
  w: 'majority'
};

console.log('\nÌ∫Ä Connecting to MongoDB Atlas...');
console.log('Timeout: 10 seconds');

const startTime = Date.now();

mongoose.connect(uri, options)
  .then(async () => {
    const endTime = Date.now();
    console.log(`\n‚úÖ SUCCESS! Connected in ${endTime - startTime}ms`);
    console.log('Host:', mongoose.connection.host);
    console.log('Database:', mongoose.connection.name);
    
    // Test database access
    const count = await mongoose.connection.db.collection('employees').countDocuments();
    console.log(`Employees in database: ${count}`);
    
    process.exit(0);
  })
  .catch(err => {
    const endTime = Date.now();
    console.log(`\n‚ùå FAILED after ${endTime - startTime}ms`);
    console.log('Error name:', err.name);
    console.log('Error code:', err.code);
    console.log('Error message:', err.message);
    
    console.log('\nÌ¥ß TROUBLESHOOTING:');
    console.log('1. Check password in .env file');
    console.log('2. Verify username: jlpanetta1681');
    console.log('3. Check network access in Atlas');
    console.log('4. Ensure database "talent-risk" exists');
    
    process.exit(1);
  });

// Timeout after 15 seconds
setTimeout(() => {
  console.log('\n‚è∞ Connection timeout (15 seconds)');
  process.exit(1);
}, 15000);
