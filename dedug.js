const mongoose = require("mongoose");

const MONGO_URI = "mongodb://mrsonukumar470_db_user:sg6JDDI2QGeh5e8S@ac-yc26bpr-shard-00-00.rrgm4ij.mongodb.net:27017,ac-yc26bpr-shard-00-01.rrgm4ij.mongodb.net:27017,ac-yc26bpr-shard-00-02.rrgm4ij.mongodb.net:27017/my-app?ssl=true&replicaSet=atlas-dnrfti-shard-0&authSource=admin&retryWrites=true&w=majority";
  console.log("🔍 Connecting to MongoDB...\n");

async function connectDB() {

  try {
    await mongoose.connect(MONGO_URI, {
    });

    console.log("✅ MongoDB Connected Successfully!");
    console.log("📦 Database:", mongoose.connection.name);

  } catch (err) {
    console.log("❌ MongoDB Connection Failed:\n");

  //   console.log("👉 Error Message:", err.message);

  //   if (err.message.includes("bad auth")) {
  //     console.log("⚠️ Issue: Username or Password is incorrect");
  //   } else if (err.message.includes("ENOTFOUND")) {
  //     console.log("⚠️ Issue: DNS not resolving (check internet or DNS)");
  //   } else if (err.message.includes("ECONNREFUSED")) {
  //     console.log("⚠️ Issue: Network blocked / IP not whitelisted");
  //   } else if (err.message.includes("timed out")) {
  //     console.log("⚠️ Issue: Cluster paused or unreachable");
  //   } else {
  //     console.log("⚠️ Unknown issue — check full error above");
  //   }

  // } finally {
  //   await mongoose.disconnect();
  //   console.log("\n🔚 Process Finished");
  // }
}}

connectDB();