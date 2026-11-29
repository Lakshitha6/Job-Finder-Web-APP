const Job = require('../models/Job');


const getJobs = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    // 1. Extract filters from URL query parameters
    const { search, location, job_type, source } = req.query;
    const query = {};

    // 2. Build the MongoDB query dynamically
    if (search) {
      // Search in title, company, or skills
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { extracted_skills: { $regex: search, $options: 'i' } }
      ];
    }
    if (location && location !== 'All') query.location = { $regex: location, $options: 'i' };
    if (job_type && job_type !== 'All') query.job_type = job_type;
    if (source && source !== 'All') query.source = source;

    // Sort newest scraped/updated first
    const jobs = await Job.find(query)
      .sort({ posted_at: -1, scraped_at: -1 })
      .skip(skip)
      .limit(limit);

    const totalJobs = await Job.countDocuments(query);

    res.status(200).json({
      success: true,
      count: jobs.length,
      totalPages: Math.ceil(totalJobs / limit),
      currentPage: page,
      data: jobs
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getJobs };