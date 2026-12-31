import api from './api.js';

const statusToApi = {
  Saved: 'SAVED',
  Applied: 'APPLIED',
  Interviewing: 'INTERVIEWING',
  Rejected: 'REJECTED',
};

const statusFromApi = Object.fromEntries(
  Object.entries(statusToApi).map(([label, value]) => [value, label]),
);

function toJob(job) {
  const company = job.companyName || '';
  return {
    ...job,
    id: job._id,
    company,
    initials: company.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase(),
    color: 'indigo',
    role: job.role || '',
    location: job.location || '',
    skillsRequired: Array.isArray(job.skills) ? job.skills.join('\n') : '',
    applicationLink: job.applyLink || '',
    deadline: job.deadline || '',
    appliedDate: job.appliedDate || '',
    status: statusFromApi[job.status] || job.status,
  };
}

function toPayload(values) {
  const skills = Array.isArray(values.skillsRequired)
    ? values.skillsRequired
    : (values.skillsRequired || '')
      .split(/\r?\n|[,;•]/)
      .map((skill) => skill.replace(/^\s*[-*•]\s*/, '').trim())
      .filter(Boolean);
  const payload = {
    companyName: values.company?.trim(),
    role: values.role?.trim(),
    location: values.location?.trim(),
    skills,
    experience: values.experience?.trim(),
    status: statusToApi[values.status] || values.status,
  };

  const optional = {
    batch: values.batch?.trim(),
    ctc: values.ctc?.trim(),
    applyLink: values.applicationLink?.trim(),
    jobDescription: values.jobDescription?.trim(),
    appliedDate: values.appliedDate,
    deadline: values.deadline,
  };
  Object.entries(optional).forEach(([key, value]) => {
    if (key === 'appliedDate' || key === 'deadline') payload[key] = value || null;
    else if (value) payload[key] = value;
  });
  return payload;
}

function handleError(error, fallback) {
  const apiError = new Error(error?.response?.data?.message || fallback);
  apiError.status = error?.response?.status;
  throw apiError;
}

export async function getAllJobs({ page = 1, limit = 10 } = {}) {
  try {
    const { data } = await api.get('/jobs', { params: { page, limit } });
    const result = data.data;
    return { ...result, jobs: (result.jobs || []).map(toJob) };
  } catch (error) {
    handleError(error, 'Could not load applications. Please try again.');
  }
}

export async function getJobById(jobId) {
  try {
    const { data } = await api.get(`/jobs/${jobId}`);
    return toJob(data.data.job);
  } catch (error) {
    handleError(error, 'Could not load this application. Please try again.');
  }
}

export async function createJob(values) {
  try {
    const { data } = await api.post('/jobs', toPayload(values));
    return toJob(data.data.job);
  } catch (error) {
    handleError(error, 'Could not save this application. Please try again.');
  }
}

export async function updateJob(jobId, values) {
  try {
    const { data } = await api.put(`/jobs/${jobId}`, toPayload(values));
    return toJob(data.data.job);
  } catch (error) {
    handleError(error, 'Could not update this application. Please try again.');
  }
}

export async function deleteJob(jobId) {
  try {
    const { data } = await api.delete(`/jobs/${jobId}`);
    return data.data.job;
  } catch (error) {
    handleError(error, 'Could not delete this application. Please try again.');
  }
}

export async function filterJobs(status) {
  try {
    const { data } = await api.get('/jobs/filter', { params: { status: statusToApi[status] || status } });
    return (data.data.jobs || []).map(toJob);
  } catch (error) {
    handleError(error, 'Could not filter applications. Please try again.');
  }
}

export async function searchJobs(keyword, { page = 1, limit = 10 } = {}) {
  try {
    const { data } = await api.get('/jobs/search', { params: { keyword, page, limit } });
    const result = data.data;
    return { ...result, jobs: (result.jobs || []).map(toJob) };
  } catch (error) {
    handleError(error, 'Could not search applications. Please try again.');
  }
}

export async function getDashboardStats() {
  try {
    const { data } = await api.get('/jobs/dashboard/stats');
    return data.data.stats;
  } catch (error) {
    handleError(error, 'Could not load dashboard statistics. Please try again.');
  }
}
