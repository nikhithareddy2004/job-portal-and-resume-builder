import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const checkUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
    
    // Check all users
    const allUsers = await User.find({});
    console.log(`\n📊 Total users in database: ${allUsers.length}`);
    
    if (allUsers.length > 0) {
      console.log("\n👥 All users:");
      allUsers.forEach((user, index) => {
        console.log(`${index + 1}. ${user.name} (${user.email}) - Role: ${user.role}`);
      });
    }
    
    // Check for demo users specifically
    const candidateUser = await User.findOne({ email: "candidate@demo.com" });
    const companyUser = await User.findOne({ email: "hiring@techcorp.com" });
    
    console.log("\n🔍 Demo User Check:");
    console.log(`Candidate user exists: ${candidateUser ? '✅ Yes' : '❌ No'}`);
    console.log(`Company user exists: ${companyUser ? '✅ Yes' : '❌ No'}`);
    
    if (candidateUser) {
      console.log(`\n🔐 Testing candidate password match:`);
      const passwordMatch = await candidateUser.matchPassword("demo123");
      console.log(`Password matches: ${passwordMatch ? '✅ Yes' : '❌ No'}`);
    }
    
    if (companyUser) {
      console.log(`\n🔐 Testing company password match:`);
      const passwordMatch = await companyUser.matchPassword("password123");
      console.log(`Password matches: ${passwordMatch ? '✅ Yes' : '❌ No'}`);
    }
    
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB");
  }
};

checkUsers();
