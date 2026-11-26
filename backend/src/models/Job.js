const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  source: { type: String, required: true },
  external_id: { type: String, required: true },
  title: { type: String, required: true },
  company: { type: String, default: "Not specified" },
  logo: { type: String, default: "" },
  url: { type: String, required: true },
  location: { type: String, default: "Sri Lanka" },
  job_type: { type: String, default: "Not specified" },
  salary: { type: String, default: "Not specified" },
  category: { type: String, default: "General" },
  deadline: { type: String, default: null },
  description: { type: String, default: "" },
  posted_at: { type: String, default: null },
  scraped_at: { type: String, default: null },
  last_seen: { type: Date, default: Date.now },
  extracted_skills: [{ type: String }]
    }, 
        { timestamps: true,
          collection: 'jobs'
        }
);

jobSchema.index(
    {source: 1, external_id: 1},
    { unique: true }
);

jobSchema.index({ last_seen: -1 });

module.exports = mongoose.model('Job', jobSchema)