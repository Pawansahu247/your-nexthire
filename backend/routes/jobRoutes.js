import express from "express";
import {
  getAllJobs, getSingleJob, getMyJobs,
  postJob, updateJob, deleteJob,
} from "../controllers/jobController.js";
import { isAuthenticated, isEmployer } from "../middlewares/auth.js";

const router = express.Router();

router.get("/getall", getAllJobs);
router.get("/getsinglejob/:id", getSingleJob);
router.get("/getmyjobs", isAuthenticated, isEmployer, getMyJobs);
router.post("/post", isAuthenticated, isEmployer, postJob);
router.put("/update/:id", isAuthenticated, isEmployer, updateJob);
router.delete("/delete/:id", isAuthenticated, isEmployer, deleteJob);

export default router;
