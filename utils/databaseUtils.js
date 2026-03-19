const mongodb = require('mongodb');
const { get } = require('mongoose');

const mongoClient = mongodb.MongoClient;

// Local MongoDB URL
const MONGO_URL = "mongodb://127.0.0.1:27017";

let _db;

const mongoConnect = (callback) => {
  mongoClient.connect(MONGO_URL)
    .then((client) => {
      callback();
      _db = client.db('airbnb');
    })
    .catch((error) => {
      console.log("❌ Error connecting to MongoDb", error);
    });
};

const getDB = () => {
  if(!_db){
    throw new Error("Mongo not connected");
  }
  return _db;
}

exports.mongoConnect = mongoConnect;
exports.getDB = getDB;