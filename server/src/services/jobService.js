import Job from "../models/Job.js";
import mongoose from "mongoose";
export const createJobService = async (userId, jobData) => {
  const job = await Job.create({
    userId,
    ...jobData,
  });

  return job;
};

// Get All Jobs with Pagination
export const getAllJobsService = async (userId, page, limit) => {
  const skip = (page - 1) * limit;

  const [jobs, totalJobs] = await Promise.all([
    Job.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Job.countDocuments({ userId }),
  ]);

  return {
    jobs,
    totalJobs,
    totalPages: Math.ceil(totalJobs / limit),
    currentPage: page,
  };
};



// Get a single job by ID

export const getSingleJobService = async (jobId, userId) => {
  const job = await Job.findOne({
    _id: jobId,
    userId,
  });

  return job;
};

// Update Job

export const updateJobService = async (jobId, userId, updateData) => {
  const updatedJob = await Job.findOneAndUpdate(
    {
      _id: jobId,
      userId: userId,
    },
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );

  return updatedJob;
};

// Delete Job

export const deleteJobService = async (jobId, userId) => {
  const deletedJob = await Job.findOneAndDelete({
    _id: jobId,
    userId,
  });

  return deletedJob;
};

// Get Jobs By Status
export const getJobsByStatusService = async (userId, status) => {
  const jobs = await Job.find({
    userId,
    status,
  }).sort({
    createdAt: -1,
  });

  return jobs;
};

// Get Dashboard Statistics
export const getDashboardStatsService = async (userId) => {
  const stats = await Job.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ]);

  return stats;
};

// Search Jobs
export const searchJobsService = async (
  userId,
  keyword,
  page,
  limit
) => {
  const skip = (page - 1) * limit;

  const searchQuery = {
    userId,
    $or: [
      { companyName: { $regex: keyword, $options: "i" } },
      { role: { $regex: keyword, $options: "i" } },
      { location: { $regex: keyword, $options: "i" } },
    ],
  };

  const [jobs, totalJobs] = await Promise.all([
    Job.find(searchQuery)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Job.countDocuments(searchQuery),
  ]);

  return {
    jobs,
    totalJobs,
    totalPages: Math.ceil(totalJobs / limit),
    currentPage: page,
  };
};
