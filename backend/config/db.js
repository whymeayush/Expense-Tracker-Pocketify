import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb://whymeayush:whymeayush@ac-l3wwzxb-shard-00-00.nevck5y.mongodb.net:27017,ac-l3wwzxb-shard-00-01.nevck5y.mongodb.net:27017,ac-l3wwzxb-shard-00-02.nevck5y.mongodb.net:27017/?ssl=true&replicaSet=atlas-tcfkyr-shard-0&authSource=admin&appName=Cluster0"
    );

    console.log("✅ MongoDB Connected");
    console.log("Host:", conn.connection.host);
  } catch (error) {
    console.error("❌ MongoDB Connection Error");
    console.error(error);
  }
};