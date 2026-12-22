import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { API_BASE_URL } from '../services/api';

const MyApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await api.get('/api/applications/my-applications');
        setApplications(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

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
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Job Applications</h2>
          <p className="text-muted mb-0">Track the real-time hiring status of your submitted applications</p>
        </div>
        <Link to="/jobs" className="btn btn-primary">
          Browse More Jobs
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : applications.length === 0 ? (
        <div className="card border-0 shadow-sm p-5 text-center rounded-4">
          <i className="bi bi-folder2-open fs-1 text-muted mb-3"></i>
          <h5>No Applications Yet</h5>
          <p className="text-muted small mb-3">Start applying to roles that match your skills.</p>
          <div>
            <Link to="/jobs" className="btn btn-primary">
              Explore Jobs
            </Link>
          </div>
        </div>
      ) : (
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Job Position</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Applied Date</th>
                  <th>Resume Used</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <Link to={`/jobs/${app.job_id}`} className="fw-bold text-decoration-none">
                        {app.job?.title}
                      </Link>
                    </td>
                    <td className="fw-medium">{app.job?.company?.name}</td>
                    <td className="small text-muted">{app.job?.location}</td>
                    <td className="small text-muted">
                      {new Date(app.applied_at).toLocaleDateString()}
                    </td>
                    <td>
                      <a
                        href={`${API_BASE_URL}${app.resume_url}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-outline-secondary"
                      >
                        <i className="bi bi-file-earmark-pdf me-1 text-danger"></i>View PDF
                      </a>
                    </td>
                    <td>
                      <span className={`badge text-capitalize px-3 py-2 ${statusBadge(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyApplicationsPage;
