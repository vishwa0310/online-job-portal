import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { API_BASE_URL } from '../services/api';
import { useAuth } from '../context/AuthContext';

const JobSeekerDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [profRes, appRes, savedRes] = await Promise.all([
          api.get('/api/users/profile'),
          api.get('/api/applications/my-applications'),
          api.get('/api/users/saved-jobs'),
        ]);
        setProfile(profRes.data);
        setApplications(appRes.data);
        setSavedJobs(savedRes.data);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  const shortlistedCount = applications.filter((a) => a.status === 'shortlisted').length;
  const acceptedCount = applications.filter((a) => a.status === 'accepted').length;

  const statusBadge = (status) => {
    const map = {
      applied: 'bg-primary-subtle text-primary',
      shortlisted: 'bg-warning-subtle text-warning-emphasis',
      accepted: 'bg-success-subtle text-success',
      rejected: 'bg-danger-subtle text-danger',
    };
    return map[status] || 'bg-secondary';
  };

  return (
    <div className="container py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Welcome, {user?.full_name}</h2>
          <p className="text-muted mb-0">
            {profile?.headline || 'Complete your professional headline and upload your PDF resume'}
          </p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/seeker/profile" className="btn btn-outline-primary">
            <i className="bi bi-pencil-square me-1"></i>Edit Profile & Resume
          </Link>
          <Link to="/jobs" className="btn btn-primary">
            <i className="bi bi-search me-1"></i>Find Jobs
          </Link>
        </div>
      </div>

      {/* Resume Warning Banner */}
      {!profile?.resume_url && (
        <div className="alert alert-warning d-flex justify-content-between align-items-center rounded-4 mb-4">
          <div>
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <strong>Action Needed:</strong> Upload your PDF resume so you can apply to jobs with one click.
          </div>
          <Link to="/seeker/profile" className="btn btn-sm btn-warning fw-semibold">
            Upload Resume
          </Link>
        </div>
      )}

      {/* KPI Cards */}
      <div className="row g-4 mb-5">
        <div className="col-6 col-lg-3">
          <div className="card stat-card p-4">
            <span className="text-muted small fw-semibold">Total Applied</span>
            <h2 className="fw-bold text-primary mt-2 mb-0">{applications.length}</h2>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="card stat-card p-4">
            <span className="text-muted small fw-semibold">Shortlisted</span>
            <h2 className="fw-bold text-warning mt-2 mb-0">{shortlistedCount}</h2>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="card stat-card p-4">
            <span className="text-muted small fw-semibold">Accepted Offers</span>
            <h2 className="fw-bold text-success mt-2 mb-0">{acceptedCount}</h2>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div className="card stat-card p-4">
            <span className="text-muted small fw-semibold">Saved Jobs</span>
            <h2 className="fw-bold text-danger mt-2 mb-0">{savedJobs.length}</h2>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Recent Applications */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Recent Applications</h5>
              <Link to="/my-applications" className="small text-decoration-none fw-semibold">
                View All
              </Link>
            </div>

            {applications.length === 0 ? (
              <p className="text-muted small mb-0">
                You haven&apos;t applied to any jobs yet. <Link to="/jobs">Browse open positions</Link>.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Job Role</th>
                      <th>Company</th>
                      <th>Applied On</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.slice(0, 5).map((app) => (
                      <tr key={app.id}>
                        <td>
                          <Link to={`/jobs/${app.job_id}`} className="fw-semibold text-decoration-none">
                            {app.job?.title}
                          </Link>
                        </td>
                        <td className="small text-muted">{app.job?.company?.name}</td>
                        <td className="small text-muted">
                          {new Date(app.applied_at).toLocaleDateString()}
                        </td>
                        <td>
                          <span className={`badge text-capitalize ${statusBadge(app.status)}`}>
                            {app.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Profile & Resume Summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h5 className="fw-bold mb-3">Profile Snapshot</h5>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-3">
              <li>
                <strong className="text-muted">Location:</strong> {profile?.location || 'Not set'}
              </li>
              <li>
                <strong className="text-muted">Experience:</strong> {profile?.experience_years || 0} Years
              </li>
              <li>
                <strong className="text-muted">Skills:</strong> {profile?.skills || 'Not added yet'}
              </li>
            </ul>

            {profile?.resume_url ? (
              <div className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center">
                <div className="text-truncate me-2 small">
                  <i className="bi bi-file-earmark-pdf-fill text-danger me-1"></i>
                  <strong>{profile.resume_filename || 'Resume.pdf'}</strong>
                </div>
                <a
                  href={`${API_BASE_URL}${profile.resume_url}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-primary"
                >
                  Open
                </a>
              </div>
            ) : (
              <Link to="/seeker/profile" className="btn btn-outline-primary btn-sm w-100">
                Upload PDF Resume
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobSeekerDashboard;
