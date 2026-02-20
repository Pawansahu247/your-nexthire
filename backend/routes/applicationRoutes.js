import express from "express";
import {
  applyForJob, getEmployerApplications,
  getMyApplications, deleteApplication,
} from "../controllers/applicationController.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post("/apply/:jobId", isAuthenticated, applyForJob);
router.get("/employer/getall", isAuthenticated, getEmployerApplications);
router.get("/jobseeker/getall", isAuthenticated, getMyApplications);
router.delete("/delete/:id", isAuthenticated, deleteApplication);

export default router;
