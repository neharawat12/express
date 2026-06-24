import express from "express";
import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from "../controllers/students/students";

const router = express.Router();

router.post("/create-student", createStudent);
router.get("/get-students", getAllStudents);
router.get("/get-student/:id", getStudentById);
router.put("/update-student/:id", updateStudent);
router.delete("/delete-student/:id", deleteStudent);

export default router;