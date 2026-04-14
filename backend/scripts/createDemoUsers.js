import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

dotenv.config();

const createDemoUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/jobportal");
    console.log("Connected to MongoDB");

    // Clear existing demo users
    await User.deleteMany({ 
      email: { $in: ["candidate@demo.com", "hiring@techcorp.com"] }
    });
    console.log("Cleared existing demo users");

    // Create demo candidate user
    const candidatePassword = "demo123";
    const candidateUser = new User({
      name: "John Doe",
      email: "candidate@demo.com",
      password: candidatePassword, // Don't hash here - let the model pre-save hook handle it
      role: "candidate",
      skills: ["JavaScript", "React", "Node.js", "Python", "MongoDB"],
      experience: [
        {
          title: "Frontend Developer",
          company: "Tech Solutions Inc",
          location: "San Francisco, CA",
          from: new Date("2022-01-01"),
          to: new Date("2023-12-31"),
          current: false,
          description: "Developed responsive web applications using React and modern JavaScript"
        }
      ],
      education: [
        {
          school: "University of Technology",
          degree: "Bachelor of Computer Science",
          fieldOfStudy: "Computer Science",
          from: new Date("2018-09-01"),
          to: new Date("2022-06-30"),
          current: false,
          description: "Graduated with honors, GPA 3.8"
        }
      ]
    });

    // Create demo company user (if not exists)
    let companyUser = await User.findOne({ email: "hiring@techcorp.com" });
    if (!companyUser) {
      const companyPassword = "password123";
      companyUser = new User({
        name: "Tech Corp Admin",
        companyName: "TechCorp Solutions",
        email: "hiring@techcorp.com",
        password: companyPassword, // Don't hash here - let the model pre-save hook handle it
        role: "company",
        industry: "Technology",
      });
    }

    // Save users
    await candidateUser.save();
    await companyUser.save();

    console.log("✅ Demo users created successfully!");
    console.log("\n🔑 Login Credentials:");
    console.log("\n👤 Job Seeker:");
    console.log("   Email: candidate@demo.com");
    console.log("   Password: demo123");
    console.log("\n🏢 Employer:");
    console.log("   Email: hiring@techcorp.com");
    console.log("   Password: password123");

  } catch (error) {
    console.error("Error creating demo users:", error);
  } finally {
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB");
  }
};

// Run the script
createDemoUsers();
