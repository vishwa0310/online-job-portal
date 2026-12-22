import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { API_BASE_URL } from '../services/api';

const EmployerDashboard = () => {
  const [employerProfile, setEmployerProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadEmployerData = async () => {
    setLoading(true);
    try {
      const [empRes, jobsRes] = await Promise.all([
        api.get('/api/employers/profile'),
        api.get('/api/employers/my-jobs'),
      ]);
      setEmployerProfile(empRes.data);
      setJobs(jobsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployerData();
  }, []);

  const handleViewApplicants = async (job) => {
    setSelectedJob(job);
    setLoadingApplicants(true);
    try {
      const res = await api.get(`/api/applications/job/${job.id}`);
      setApplicants(res.data);
    } catch (err) {
      alert('Failed to load applicants');
    } finally {
      setLoadingApplicants(false);
    }
  };

  const handleUpdateApplicantStatus = async (applicationId, newStatus) => {
    try {
      const res = await api.put(`/api/applications/${applicationId}/status`, {
        status: newStatus,
      });
      setApplicants((prev) =>
        prev.map((a) => (a.id === applicationId ? res.data : a))
      );
    } catch (err) {
      alert('Failed to update candidate status');
    }
  };

  const handleDownloadResume = async (applicationId, applicantName) => {
    try {
      const response = await api.get(`/api/applications/${applicationId}/download-resume`, {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${applicantName.replace(/\s+/g, '_')}_Resume.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Could not download resume PDF.');
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job post?')) return;
    try {
      await api.delete(`/api/jobs/${jobId}`);
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
      if (selectedJob?.id === jobId) {
        setSelectedJob(null);
        setApplicants([]);
      }
    } catch (err) {
      alert('Failed to delete job post');
    }
  };

  const handleSaveJobEdit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/api/jobs/${editingJob.id}`, {
        title: editingJob.title,
        location: editingJob.location,
        vacancies: Number(editingJob.vacancies),
        salary_min: editingJob.salary_min ? Number(editingJob.salary_min) : null,
        salary_max: editingJob.salary_max ? Number(editingJob.salary_max) : null,
        status: editingJob.status,
      });
      setJobs((prev) => prev.map((j) => (j.id === editingJob.id ? { ...j, ...res.data } : j)));
      setEditingJob(null);
    } catch (err) {
      alert('Failed to update job post');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  const totalApplicants = jobs.reduce((acc, j) => acc + (j.applicants_count || 0), 0);
  const totalVacancies = jobs.reduce((acc, j) => acc + (j.vacancies || 0), 0);

  return (
    <div className="container py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Employer Dashboard</h2>
          <p className="text-muted mb-0">
            Company: <strong>{employerProfile?.company?.name}</strong>
          </p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/employer/company" className="btn btn-outline-primary">
            <i className="bi bi-building me-1"></i>Company Profile
          </Link>
          <Link to="/employer/post-job" className="btn btn-primary">
            <i className="bi bi-plus-circle me-1"></i>Post New Job
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card stat-card p-4">
            <span className="text-muted small fw-semibold">Posted Jobs</span>
            <h2 className="fw-bold text-primary mt-2 mb-0">{jobs.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card stat-card p-4">
            <span className="text-muted small fw-semibold">Total Applicants</span>
            <h2 className="fw-bold text-success mt-2 mb-0">{totalApplicants}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card stat-card p-4">
            <span className="text-muted small fw-semibold">Open Vacancies</span>
            <h2 className="fw-bold text-info mt-2 mb-0">{totalVacancies}</h2>
          </div>
        </div>
      </div>

      {/* Inline Job Quick-Edit Modal/Card */}
      {editingJob && (
        <div className="card border-primary shadow-sm rounded-4 p-4 mb-4">
          <h5 className="fw-bold mb-3">Edit Job: {editingJob.title}</h5>
          <form onSubmit={handleSaveJobEdit} className="row g-3">
            <div className="col-md-4">
              <label className="form-label small fw-semibold">Title</label>
              <input
                type="text"
                className="form-control"
                value={editingJob.title}
                onChange={(e) => setEditingJob({ ...editingJob, title: e.target.value })}
                required
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-semibold">Location</label>
              <input
                type="text"
                className="form-control"
                value={editingJob.location}
                onChange={(e) => setEditingJob({ ...editingJob, location: e.target.value })}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label small fw-semibold">Vacancies</label>
              <input
                type="number"
                min="1"
                className="form-control"
                value={editingJob.vacancies}
                onChange={(e) => setEditingJob({ ...editingJob, vacancies: e.target.value })}
                required
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-semibold">Status</label>
              <select
                className="form-select"
                value={editingJob.status}
                onChange={(e) => setEditingJob({ ...editingJob, status: e.target.value })}
              >
                <option value="approved">Approved (Open)</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <div className="col-12 d-flex gap-2">
              <button type="submit" className="btn btn-primary btn-sm px-4">Save Changes</button>
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setEditingJob(null)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Posted Jobs Table */}
      <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
        <h5 className="fw-bold mb-3">Manage Your Job Listings</h5>
        {jobs.length === 0 ? (
          <p className="text-muted small mb-0">
            No jobs posted yet. <Link to="/employer/post-job">Create your first job post</Link>.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Job Title</th>
                  <th>Location</th>
                  <th>Vacancies</th>
                  <th>Status</th>
                  <th>Applicants</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td className="fw-semibold">{job.title}</td>
                    <td className="small text-muted">{job.location}</td>
                    <td>{job.vacancies}</td>
                    <td>
                      <span
                        className={`badge text-capitalize ${
                          job.status === 'approved'
                            ? 'bg-success-subtle text-success'
                            : job.status === 'pending'
                            ? 'bg-warning-subtle text-warning-emphasis'
                            : 'bg-secondary-subtle text-secondary'
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleViewApplicants(job)}
                      >
                        View Applicants ({job.applicants_count || 0})
                      </button>
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-light border me-2"
                        onClick={() => setEditingJob(job)}
                        title="Edit Job"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteJob(job.id)}
                        title="Delete Job"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Applicants Drawer / Panel */}
      {selectedJob && (
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">
              Applicants for: <span className="text-primary">{selectedJob.title}</span>
            </h5>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setSelectedJob(null)}
            >
              Close
            </button>
          </div>

          {loadingApplicants ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : applicants.length === 0 ? (
            <p className="text-muted small mb-0">No candidates have applied to this job yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Candidate</th>
                    <th>Experience & Skills</th>
                    <th>Resume</th>
                    <th>Status</th>
                    <th className="text-end">Decision</th>
                  </tr>
                </thead>
                <tbody>
                  {applicants.map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div className="fw-bold">{app.applicant_info?.full_name}</div>
                        <div className="small text-muted">{app.applicant_info?.email}</div>
                        {app.cover_letter && (
                          <div className="small text-secondary fst-italic mt-1">
                            &ldquo;{app.cover_letter}&rdquo;
                          </div>
                        )}
                      </td>
                      <td className="small">
                        <div><strong>{app.applicant_info?.experience_years || 0} yrs</strong> experience</div>
                        <div className="text-muted">{app.applicant_info?.skills || 'N/A'}</div>
                      </td>
                      <td>
                        <button
                          onClick={() =>
                            handleDownloadResume(app.id, app.applicant_info?.full_name || 'Candidate')
                          }
                          className="btn btn-sm btn-outline-danger"
                        >
                          <i className="bi bi-download me-1"></i>PDF
                        </button>
                      </td>
                      <td>
                        <span
                          className={`badge text-capitalize ${
                            app.status === 'accepted'
                              ? 'bg-success'
                              : app.status === 'shortlisted'
                              ? 'bg-warning text-dark'
                              : app.status === 'rejected'
                              ? 'bg-danger'
                              : 'bg-primary'
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td className="text-end">
                        <div className="btn-group btn-group-sm">
                          <button
                            className="btn btn-outline-warning"
                            onClick={() => handleUpdateApplicantStatus(app.id, 'shortlisted')}
                          >
                            Shortlist
                          </button>
                          <button
                            className="btn btn-outline-success"
                            onClick={() => handleUpdateApplicantStatus(app.id, 'accepted')}
                          >
                            Accept
                          </button>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => handleUpdateApplicantStatus(app.id, 'rejected')}
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EmployerDashboard;
