import mongoose from "mongoose";

async function connectToDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/bookStore");
  } catch (error) {
    console.log(error);
  }
}
export default connectToDB;
