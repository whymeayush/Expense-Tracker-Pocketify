import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const mongoUri =
      process.env.MONGODB_URI ||
      "mongodb://whymeayush:whymeayush@ac-l3wwzxb-shard-00-00.nevck5y.mongodb.net:27017,ac-l3wwzxb-shard-00-01.nevck5y.mongodb.net:27017,ac-l3wwzxb-shard-00-02.nevck5y.mongodb.net:27017/pocketify?ssl=true&replicaSet=atlas-tcfkyr-shard-0&authSource=admin&appName=Cluster0";

    const conn = await mongoose.connect(mongoUri);

    console.log("✅ MongoDB Connected:", conn.connection.host);
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
  }
};