import express from "express";

import { createJob,getAllJobs,getSingleJob,updateJob,deleteJob,getJobsByStatus,getDashboardStats,searchJobs,} from "../controllers/jobController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createJob);
router.get("/", authMiddleware, getAllJobs);
router.get("/filter", authMiddleware, getJobsByStatus);
router.get("/dashboard/stats", authMiddleware, getDashboardStats);
router.get("/search", authMiddleware, searchJobs);
router.get("/:jobId", authMiddleware, getSingleJob);
router.put("/:jobId", authMiddleware, updateJob);
router.delete("/:jobId", authMiddleware, deleteJob);


export default router;