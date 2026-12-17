import mongoose from "mongoose";
import { DB_URI } from "../config.js";
import express from 'express'
import { realTimeGateway } from "../modules/index.js";
export const bootstrapDB = async (app:express.Application, port:Number) => {
  try {
    await mongoose.connect(DB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("DB connected successfully✅");
    const httpServer=app.listen(port, () => {
      console.log(`app is running on port ${port}`);
      realTimeGateway.initializeIo(httpServer)
    });
    // await UserModel.syncIndexes();
  } catch (error) {
    console.log("DB failed to connect❌");
  }
};
