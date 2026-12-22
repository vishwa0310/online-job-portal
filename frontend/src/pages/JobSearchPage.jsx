import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import JobCard from '../components/JobCard';
import { useAuth } from '../context/AuthContext';

const JobSearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();

  const [filters, setFilters] = useState({
    title: searchParams.get('title') || '',
    location: searchParams.get('location') || '',
    category: searchParams.get('category') || '',
    job_type: searchParams.get('job_type') || '',
    skills: searchParams.get('skills') || '',
    min_salary: searchParams.get('min_salary') || '',
    max_experience: searchParams.get('max_experience') || '',
  });

  const [jobs, setJobs] = useState([]);
  const [savedJobIds, setSavedJobIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  const executeSearch = async (activeFilters) => {
    setLoading(true);
    try {
      const cleanParams = {};
      Object.entries(activeFilters).forEach(([k, v]) => {
        if (v !== '' && v !== null && v !== undefined) {
          cleanParams[k] = v;
        }
      });
      const res = await api.get('/api/jobs', { params: cleanParams });
      setJobs(res.data);

      if (user?.role === 'job_seeker') {
        const savedRes = await api.get('/api/users/saved-jobs');
        setSavedJobIds(new Set(savedRes.data.map((s) => s.job_id)));
      }
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    executeSearch(filters);
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const nextParams = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v) nextParams.set(k, v);
    });
    setSearchParams(nextParams);
    executeSearch(filters);
  };

  const handleReset = () => {
    const empty = {
      title: '',
      location: '',
      category: '',
      job_type: '',
      skills: '',
      min_salary: '',
      max_experience: '',
    };
    setFilters(empty);
    setSearchParams({});
    executeSearch(empty);
  };

  const handleToggleSave = async (jobId) => {
    try {
      const res = await api.post(`/api/users/saved-jobs/${jobId}`);
      setSavedJobIds((prev) => {
        const next = new Set(prev);
        if (res.data.saved) next.add(jobId);
        else next.delete(jobId);
        return next;
      });
    } catch (err) {
      alert('Failed to update saved job');
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-1">Advanced Job Search</h2>
      <p className="text-muted mb-4">Filter opportunities by title, location, salary, skills, and experience</p>

      <div className="row g-4">
        {/* Filter Sidebar */}
        <div className="col-lg-3">
          <form onSubmit={handleSearchSubmit} className="card border-0 shadow-sm rounded-4 p-4">
            <h6 className="fw-bold mb-3">
              <i className="bi bi-funnel me-2 text-primary"></i>Filter Criteria
            </h6>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Job Title / Keyword</label>
              <input
                type="text"
                name="title"
                className="form-control form-control-sm"
                placeholder="e.g., Python Developer"
                value={filters.title}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Location</label>
              <input
                type="text"
                name="location"
                className="form-control form-control-sm"
                placeholder="e.g., Remote, New York"
                value={filters.location}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Skills (Comma separated)</label>
              <input
                type="text"
                name="skills"
                className="form-control form-control-sm"
                placeholder="e.g., React, FastAPI, MySQL"
                value={filters.skills}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Minimum Annual Salary ($)</label>
              <input
                type="number"
                name="min_salary"
                className="form-control form-control-sm"
                placeholder="e.g., 80000"
                value={filters.min_salary}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Max Required Experience (Yrs)</label>
              <input
                type="number"
                name="max_experience"
                className="form-control form-control-sm"
                placeholder="e.g., 3"
                value={filters.max_experience}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Employment Type</label>
              <select
                name="job_type"
                className="form-select form-select-sm"
                value={filters.job_type}
                onChange={handleChange}
              >
                <option value="">Any Type</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Remote">Remote</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">Category</label>
              <input
                type="text"
                name="category"
                className="form-control form-control-sm"
                placeholder="e.g., Software Development"
                value={filters.category}
                onChange={handleChange}
              />
            </div>

            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary btn-sm fw-semibold py-2">
                Apply Filters
              </button>
              <button type="button" onClick={handleReset} className="btn btn-outline-secondary btn-sm">
                Reset All
              </button>
            </div>
          </form>
        </div>

        {/* Results Grid */}
        <div className="col-lg-9">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-muted small">
              Found <strong>{jobs.length}</strong> matching job{jobs.length !== 1 ? 's' : ''}
            </span>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : jobs.length === 0 ? (
            <div className="card border-0 shadow-sm p-5 text-center rounded-4">
              <i className="bi bi-search fs-1 text-muted mb-3"></i>
              <h5>No matching jobs found</h5>
              <p className="text-muted small">Try broadening your salary, location, or skill filters.</p>
            </div>
          ) : (
            <div className="row g-4">
              {jobs.map((job) => (
                <div className="col-md-6" key={job.id}>
                  <JobCard
                    job={job}
                    showSaveButton={user?.role === 'job_seeker'}
                    isSaved={savedJobIds.has(job.id)}
                    onToggleSave={handleToggleSave}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobSearchPage;
