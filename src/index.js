import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import router from "./routes/studentsroutes.js";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());


app.use(router);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});