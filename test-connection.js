const mongoose = require('mongoose');
require('dotenv').config();

console.log('Ì¥ç Testing MongoDB Connection...\n');

const uri = process.env.MONGODB_URI;
console.log('URI exists:', !!uri);
console.log('URI starts with:', uri ? uri.substring(0, 30) + '...' : 'MISSING');

// Test without mongoose first
const { MongoClient } = require('mongodb');

async function test() {
  try {
    console.log('\nÌ∫Ä Attempting connection...');
    
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000
    });
    
    await client.connect();
    console.log('‚úÖ Connected successfully!');
    
    const db = client.db('talent-risk');
    console.log('Ì≥Å Database:', db.databaseName);
    
    const collections = await db.listCollections().toArray();
    console.log('\nÌ≥Ç Collections found:');
    collections.forEach(c => console.log(`  - ${c.name}`));
    
    await client.close();
    console.log('\nÌæâ All tests passed!');
    
  } catch (error) {
    console.error('\n‚ùå Connection failed!');
    console.error('Error:', error.message);
    
    if (error.message.includes('authentication failed')) {
      console.log('\nÌ¥ê AUTHENTICATION FAILURE:');
      console.log('1. Password is incorrect');
      console.log('2. Username might be wrong');
      console.log('3. User might not have access to database');
      console.log('\nÌ≤° SOLUTION:');
      console.log('1. Go to MongoDB Atlas ‚Üí Database Access');
      console.log('2. Click "Edit" on user jlpanetta1681');
      console.log('3. Click "Autogenerate Secure Password"');
      console.log('4. COPY the new password');
      console.log('5. Update .env file with new password');
    }
  }
}

test();
