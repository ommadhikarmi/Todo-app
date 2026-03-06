
import mongoose from "mongoose";
import todoSchema from "../Schema/todoschema.js";

const todoModel = mongoose.model("todos", todoSchema);
export default todoModel;