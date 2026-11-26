import axios from 'axios';

// const api = axios.create({
//   baseURL: 'http://localhost:3001/api',
// });

const api = axios.create({
  baseURL: 'https://job-finder-web-app-o858.onrender.com/api',
});


export const getJobs = async (page = 1, limit = 12, filters = {}) => {
  try {

      const params = new URLSearchParams({ page, limit });

      if (filters.search) params.append('search', filters.search);
      if (filters.location && filters.location !== 'All') params.append('location', filters.location);
      if (filters.job_type && filters.location !== 'All') params.append('job_type', filters.job_type);
      if (filters.job_type && filters.job_type !== 'All') params.append('job_type', filters.job_type);
      if (filters.source && filters.source !== 'All') params.append('source', filters.source);

      const response = await api.get(`/jobs?${params.toString()}`);
      return response.data;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return { data: [] };
  }
};