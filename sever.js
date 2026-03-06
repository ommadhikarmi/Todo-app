import express from "express";
import mongoose from "mongoose";

import todoRoutes from "./routes/routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));


// todo routes
app.use("/api/todos", todoRoutes);

try {
  await mongoose.connect("mongodb://localhost:27017/todo");//-> database
  console.log("Connected to MongoDB");
} catch (error) {
  console.error("Error connecting to Database", error.message);
}

app.listen(1000, () => {
  console.log("Server is running on port 1000");
});
