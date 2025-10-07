const mongoose = require('mongoose');

const databaseConnection = () => {
  console.log("Connecting to MongoDB URI:", process.env.DB);

  mongoose.connect(process.env.DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }).then(async (data) => {
    console.log(`database connected successfully at server ${data.connection.host}`);

    // ✅ Add this to list all databases visible on this connection
    const admin = new mongoose.mongo.Admin(mongoose.connection.db);
    const { databases } = await admin.listDatabases();
    console.log("Databases available on this connection:");
    databases.forEach(db => console.log(" -", db.name));
  }).catch((err) => {
    console.error("Database connection error:", err);
  });
};

module.exports = databaseConnection;
