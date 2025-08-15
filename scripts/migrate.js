const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

async function runMigration() {
  let mongoUri = process.env.DATABASE_URL;
  let mongod;
  
  if (process.env.NODE_ENV === 'test') {
    mongod = await MongoMemoryServer.create();
    mongoUri = mongod.getUri();
  }

  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    // Add your migrations here
    console.log('Running database migrations...');
    
    // Example migration:
    // const db = mongoose.connection.db;
    // await db.collection('users').createIndex({ email: 1 }, { unique: true });

    console.log('Migrations completed successfully');
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    if (mongod) await mongod.stop();
  }
}

runMigration();
