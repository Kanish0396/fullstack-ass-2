import { Router } from "express";
import {
  createproduct,
  deleteproduct,
  editproduct,
  getAllProduct,
} from "../controllers/productcontroller.js"

const app = Router();

app.get("/", getAllProduct).post("/", createproduct);

app.route("/:id").patch(editproduct).delete(deleteproduct);

export default app;