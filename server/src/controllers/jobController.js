import {
  createJobService,
  getAllJobsService,
  getSingleJobService,
  updateJobService,
  deleteJobService,
  getJobsByStatusService,
  getDashboardStatsService,
  searchJobsService,
} from "../services/jobService.js";

export const createJob = async (req, res) => {
  try {
    const {
      companyName,
      role,
      location,
      skills,
      experience,
      batch,
      ctc,
      applyLink,
      jobDescription,
      appliedDate,
      deadline,
      status,
    } = req.body;

    // Validate required fields
    if (!companyName || !role || typeof location !== "string" || !location.trim() || !experience || !status) {
      return res.status(400).json({
        success: false,
        message: "Company name, role, location, experience and status are required",
      });
    }

    // Validate status
    const allowedStatuses = ["SAVED", "APPLIED", "INTERVIEWING", "REJECTED"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job status",
      });
    }

    const job = await createJobService(req.user._id, {
      companyName,
      role,
      location,
      skills,
      experience,
      batch,
      ctc,
      applyLink,
      jobDescription,
      appliedDate,
      deadline,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      data: { job },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;

    page = Number(page);
    limit = Number(limit);

    // Validate pagination values
    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid pagination values",
      });
    }

    const result = await getAllJobsService(
      req.user._id,
      page,
      limit
    );

    return res.status(200).json({
      success: true,
      message: "Jobs fetched successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// GET Single Job

export const getSingleJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await getSingleJobService(jobId, req.user._id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job fetched successfully",
      data: { job },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};


// update Job controller

export const updateJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const updateData = req.body;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update",
      });
    }

    const allowedFields = [
      "companyName",
      "role",
      "location",
      "skills",
      "experience",
      "batch",
      "ctc",
      "applyLink",
      "jobDescription",
      "appliedDate",
      "deadline",
      "status",
    ];

    const invalidFields = Object.keys(updateData).filter(
      (field) => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid fields: ${invalidFields.join(", ")}`,
      });
    }

    if (
      updateData.location !== undefined &&
      (typeof updateData.location !== "string" || !updateData.location.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Job location cannot be empty",
      });
    }

    if (
      updateData.status &&
      !["SAVED", "APPLIED", "INTERVIEWING", "REJECTED"].includes(
        updateData.status
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid job status",
      });
    }

    const updatedJob = await updateJobService(
      jobId,
      req.user._id,
      updateData
    );

    if (!updatedJob) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job updated successfully",
      data: {
        job: updatedJob,
      },
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// Delete Job controller

export const deleteJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const deletedJob = await deleteJobService(
      jobId,
      req.user._id
    );

    if (!deletedJob) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully",
      data: {
        job: deletedJob,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// Get Jobs By Status
export const getJobsByStatus = async (req, res) => {
  try {
    const { status } = req.query;

    const allowedStatuses = [
      "SAVED",
      "APPLIED",
      "INTERVIEWING",
      "REJECTED",
    ];

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Job status is required",
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job status",
      });
    }

    const jobs = await getJobsByStatusService(
      req.user._id,
      status
    );

    return res.status(200).json({
      success: true,
      message: "Jobs filtered successfully",
      totalJobs: jobs.length,
      data: {
        jobs,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};


// Get Dashboard Statistics
export const getDashboardStats = async (req, res) => {
  try {
    const stats = await getDashboardStatsService(req.user._id);

    // Default counts
    const dashboardStats = {
      totalJobs: 0,
      saved: 0,
      applied: 0,
      interviewing: 0,
      rejected: 0,
    };

    // Calculate counts
    stats.forEach((item) => {
      dashboardStats[item._id.toLowerCase()] = item.count;
      dashboardStats.totalJobs += item.count;
    });

    return res.status(200).json({
      success: true,
      message: "Dashboard statistics fetched successfully",
      data: {
        stats: dashboardStats,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// Search Jobs
export const searchJobs = async (req, res) => {
  try {
    const { keyword } = req.query;

    let { page = 1, limit = 10 } = req.query;

    if (!keyword || !keyword.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search keyword is required",
      });
    }

    page = Number(page);
    limit = Number(limit);

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid pagination values",
      });
    }

    const result = await searchJobsService(
      req.user._id,
      keyword.trim(),
      page,
      limit
    );

    return res.status(200).json({
      success: true,
      message: "Jobs search completed successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};
