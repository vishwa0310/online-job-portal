import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import JobCard from '../components/JobCard';
import { useAuth } from '../context/AuthContext';

const JobListingPage = () => {
  const [jobs, setJobs] = useState([]);
  const [savedJobIds, setSavedJobIds] = useState(new Set());
  const [selectedType, setSelectedType] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchJobs = async (typeFilter = '') => {
    setLoading(true);
    try {
      const params = {};
      if (typeFilter) params.job_type = typeFilter;
      const res = await api.get('/api/jobs', { params });
      setJobs(res.data);

      if (user?.role === 'job_seeker') {
        const savedRes = await api.get('/api/users/saved-jobs');
        setSavedJobIds(new Set(savedRes.data.map((s) => s.job_id)));
      }
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(selectedType);
  }, [selectedType, user]);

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
      alert(err.response?.data?.detail || 'Error updating saved jobs');
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">All Available Jobs</h2>
          <p className="text-muted mb-0">
            Showing <strong>{jobs.length}</strong> approved career opportunities
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2 align-items-center">
          <select
            className="form-select"
            style={{ width: 'auto' }}
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">All Job Types</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Remote">Remote</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>

          <Link to="/search" className="btn btn-outline-primary">
            <i className="bi bi-sliders me-1"></i>Advanced Filters
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : jobs.length === 0 ? (
        <div className="card border-0 shadow-sm p-5 text-center rounded-4">
          <i className="bi bi-briefcase fs-1 text-muted mb-3"></i>
          <h5>No jobs match this filter</h5>
          <p className="text-muted">Try resetting the job type filter or check back later.</p>
        </div>
      ) : (
        <div className="row g-4">
          {jobs.map((job) => (
            <div className="col-md-6 col-lg-4" key={job.id}>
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
  );
};

export default JobListingPage;
