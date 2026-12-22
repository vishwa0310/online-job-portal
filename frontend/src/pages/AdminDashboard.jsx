import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [activeTab, setActiveTab] = useState('jobs');
  const [loading, setLoading] = useState(true);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, jobsRes, appsRes] = await Promise.all([
        api.get('/api/admin/stats'),
        api.get('/api/admin/users'),
        api.get('/api/admin/jobs'),
        api.get('/api/admin/applications'),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setJobs(jobsRes.data);
      setApplications(appsRes.data);
    } catch (err) {
      console.error('Admin load failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleJobModeration = async (jobId, newStatus) => {
    try {
      await api.put(`/api/admin/jobs/${jobId}/status`, null, {
        params: { new_status: newStatus },
      });
      loadAdminData();
    } catch (err) {
      alert('Failed to update job status');
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Delete this job permanently?')) return;
    try {
      await api.delete(`/api/admin/jobs/${jobId}`);
      loadAdminData();
    } catch (err) {
      alert('Failed to delete job');
    }
  };

  const handleToggleUser = async (userId) => {
    try {
      await api.put(`/api/admin/users/${userId}/toggle-status`);
      loadAdminData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to update user status');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Permanently delete this user account?')) return;
    try {
      await api.delete(`/api/admin/users/${userId}`);
      loadAdminData();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to delete user');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Admin Control Panel</h2>
        <p className="text-muted mb-0">Monitor platform metrics, moderate job posts, and manage users</p>
      </div>

      {/* Platform KPI Cards */}
      {stats && (
        <div className="row g-3 mb-5">
          <div className="col-6 col-lg-3">
            <div className="card stat-card p-4">
              <span className="text-muted small fw-semibold">Total Users</span>
              <h2 className="fw-bold text-primary mt-1 mb-1">{stats.total_users}</h2>
              <span className="small text-muted">
                {stats.total_job_seekers} Seekers &bull; {stats.total_employers} Employers
              </span>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="card stat-card p-4">
              <span className="text-muted small fw-semibold">Total Job Posts</span>
              <h2 className="fw-bold text-dark mt-1 mb-1">{stats.total_jobs}</h2>
              <span className="small text-success">
                {stats.approved_jobs} Approved &bull; {stats.pending_jobs} Pending
              </span>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="card stat-card p-4">
              <span className="text-muted small fw-semibold">Total Applications</span>
              <h2 className="fw-bold text-info mt-1 mb-1">{stats.total_applications}</h2>
              <span className="small text-muted">
                {stats.shortlisted_count} Shortlisted
              </span>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="card stat-card p-4">
              <span className="text-muted small fw-semibold">Hired / Accepted</span>
              <h2 className="fw-bold text-success mt-1 mb-1">{stats.accepted_count}</h2>
              <span className="small text-muted">
                {stats.rejected_applications_count} Rejected
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <ul className="nav nav-pills mb-4 gap-2">
        <li className="nav-item">
          <button
            className={`nav-link fw-semibold ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            Manage Job Posts ({jobs.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link fw-semibold ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Manage Users ({users.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link fw-semibold ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            All Applications ({applications.length})
          </button>
        </li>
      </ul>

      {/* Tab 1: Manage Jobs */}
      {activeTab === 'jobs' && (
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <h5 className="fw-bold mb-3">Job Posts Moderation</h5>
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th className="text-end">Moderation</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td>#{job.id}</td>
                    <td className="fw-semibold">{job.title}</td>
                    <td className="small text-muted">{job.company?.name}</td>
                    <td>
                      <span
                        className={`badge text-capitalize ${
                          job.status === 'approved'
                            ? 'bg-success'
                            : job.status === 'pending'
                            ? 'bg-warning text-dark'
                            : 'bg-danger'
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>
                    <td className="text-end">
                      <div className="btn-group btn-group-sm">
                        <button
                          className="btn btn-outline-success"
                          onClick={() => handleJobModeration(job.id, 'approved')}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-outline-warning"
                          onClick={() => handleJobModeration(job.id, 'rejected')}
                        >
                          Reject
                        </button>
                        <button
                          className="btn btn-outline-danger"
                          onClick={() => handleDeleteJob(job.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Manage Users */}
      {activeTab === 'users' && (
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <h5 className="fw-bold mb-3">Registered Job Seekers & Employers</h5>
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Account Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="fw-semibold">{u.full_name}</td>
                    <td className="small text-muted">{u.email}</td>
                    <td>
                      <span className="badge bg-light text-dark border text-capitalize">
                        {u.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${u.is_active ? 'bg-success' : 'bg-secondary'}`}>
                        {u.is_active ? 'Active' : 'Suspended'}
                      </span>
                    </td>
                    <td className="text-end">
                      {u.role !== 'admin' && (
                        <div className="btn-group btn-group-sm">
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => handleToggleUser(u.id)}
                          >
                            {u.is_active ? 'Suspend' : 'Activate'}
                          </button>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => handleDeleteUser(u.id)}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: All Applications */}
      {activeTab === 'applications' && (
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <h5 className="fw-bold mb-3">Platform-Wide Job Applications</h5>
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Applicant</th>
                  <th>Job Position</th>
                  <th>Company</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td className="fw-semibold">{app.applicant_info?.full_name}</td>
                    <td>{app.job?.title}</td>
                    <td className="small text-muted">{app.job?.company?.name}</td>
                    <td className="small text-muted">
                      {new Date(app.applied_at).toLocaleDateString()}
                    </td>
                    <td>
                      <span className="badge bg-primary text-capitalize">{app.status}</span>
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

export default AdminDashboard;
