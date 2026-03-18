const { MongoClient } = require("mongodb");

const MONGO_URL = "mongodb+srv://mrsonukumar470_db_user:sg6JDDI2QGeh5e8S@airbnb.rrgm4ij.mongodb.net/my-app?retryWrites=true&w=majority";

let _db;

const mongoConnect = (callback) => {
  MongoClient.connect(MONGO_URL)
    .then(client => {
      console.log("✅ MongoDB Connected");

      _db = client.db(); // default DB
      callback();
    })
    .catch(err => {
      console.log("❌ Connection Failed:", err.message);
    });
};

const getDb = () => {
  if (!_db) {
    throw "No database found!";
  }
  return _db;
};

module.exports = {
  mongoConnect,
  getDb
};