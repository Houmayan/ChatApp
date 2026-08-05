import mongoose from "mongoose";

export const connctDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Mongodb connected : ${conn.connection.host}`);
  } catch (error) {
    console.log("Mongodb connection Error", error);
  }
};
