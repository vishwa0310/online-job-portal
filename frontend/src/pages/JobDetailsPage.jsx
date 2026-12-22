import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api, { API_BASE_URL } from '../services/api';
import { useAuth } from '../context/AuthContext';

const JobDetailsPage = () => {
  const { jobId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [profile, setProfile] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchJobAndUserContext = async () => {
      try {
        const jobRes = await api.get(`/api/jobs/${jobId}`);
        setJob(jobRes.data);

        if (user?.role === 'job_seeker') {
          const [profRes, appsRes, savedRes] = await Promise.all([
            api.get('/api/users/profile'),
            api.get('/api/applications/my-applications'),
            api.get('/api/users/saved-jobs'),
          ]);
          setProfile(profRes.data);
          setAlreadyApplied(appsRes.data.some((a) => a.job_id === Number(jobId)));
          setIsSaved(savedRes.data.some((s) => s.job_id === Number(jobId)));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobAndUserContext();
  }, [jobId, user]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setFeedback({ type: '', text: '' });
    setApplying(true);
    try {
      await api.post('/api/applications', {
        job_id: Number(jobId),
        cover_letter: coverLetter,
      });
      setAlreadyApplied(true);
      setFeedback({
        type: 'success',
        text: 'Application submitted successfully! Track its status in My Applications.',
      });
    } catch (err) {
      setFeedback({
        type: 'danger',
        text: err.response?.data?.detail || 'Failed to submit application.',
      });
    } finally {
      setApplying(false);
    }
  };

  const handleToggleSave = async () => {
    try {
      const res = await api.post(`/api/users/saved-jobs/${jobId}`);
      setIsSaved(res.data.saved);
    } catch (err) {
      alert('Unable to toggle favorite status');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container py-5 text-center">
        <h4>Job Not Found</h4>
        <Link to="/jobs" className="btn btn-primary mt-3">Back to Jobs</Link>
      </div>
    );
  }

  const skills = job.skills_required
    ? job.skills_required.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  return (
    <div className="container py-5">
      <div className="mb-3">
        <Link to="/jobs" className="text-decoration-none text-muted small">
          <i className="bi bi-arrow-left me-1"></i> Back to All Jobs
        </Link>
      </div>

      <div className="row g-4">
        {/* Main Job Info */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 pb-4 border-bottom">
              <div>
                <span className="badge bg-primary-subtle text-primary mb-2">{job.category}</span>
                <h2 className="fw-bold mb-1">{job.title}</h2>
                <p className="text-muted mb-0 fs-6">
                  <i className="bi bi-building me-1 text-primary"></i>
                  <strong>{job.company?.name}</strong> &bull; {job.location}
                </p>
              </div>

              {user?.role === 'job_seeker' && (
                <button
                  onClick={handleToggleSave}
                  className={`btn ${isSaved ? 'btn-danger' : 'btn-outline-secondary'}`}
                >
                  <i className={`bi ${isSaved ? 'bi-heart-fill' : 'bi-heart'} me-1`}></i>
                  {isSaved ? 'Saved' : 'Save Job'}
                </button>
              )}
            </div>

            {/* Key Highlights */}
            <div className="row g-3 py-4 border-bottom">
              <div className="col-6 col-md-3">
                <span className="small text-muted d-block">Job Type</span>
                <strong className="text-dark">{job.job_type}</strong>
              </div>
              <div className="col-6 col-md-3">
                <span className="small text-muted d-block">Salary Range</span>
                <strong className="text-success">
                  {job.salary_min ? `$${Number(job.salary_min).toLocaleString()}` : 'Competitive'}
                  {job.salary_max ? ` - $${Number(job.salary_max).toLocaleString()}` : ''}
                </strong>
              </div>
              <div className="col-6 col-md-3">
                <span className="small text-muted d-block">Experience</span>
                <strong className="text-dark">
                  {job.experience_min} {job.experience_max ? `- ${job.experience_max}` : '+'} Years
                </strong>
              </div>
              <div className="col-6 col-md-3">
                <span className="small text-muted d-block">Openings</span>
                <strong className="text-dark">{job.vacancies} Vacancies</strong>
              </div>
            </div>

            {/* Job Description */}
            <div className="py-4">
              <h5 className="fw-bold mb-3">Job Description</h5>
              <p className="text-secondary" style={{ whiteSpace: 'pre-line' }}>
                {job.description}
              </p>

              {job.requirements && (
                <>
                  <h5 className="fw-bold mt-4 mb-3">Key Requirements</h5>
                  <p className="text-secondary" style={{ whiteSpace: 'pre-line' }}>
                    {job.requirements}
                  </p>
                </>
              )}

              {skills.length > 0 && (
                <>
                  <h5 className="fw-bold mt-4 mb-3">Required Skills</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {skills.map((sk, i) => (
                      <span key={i} className="badge bg-light text-dark border px-3 py-2">
                        {sk}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Apply Sidebar & Company Summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
            <h5 className="fw-bold mb-3">Apply for This Position</h5>

            {feedback.text && (
              <div className={`alert alert-${feedback.type} small`}>{feedback.text}</div>
            )}

            {!user ? (
              <div>
                <p className="small text-muted">
                  Sign in with a Job Seeker account to submit your application and PDF resume.
                </p>
                <Link to="/login" className="btn btn-primary w-100 fw-semibold">
                  Sign In to Apply
                </Link>
              </div>
            ) : user.role !== 'job_seeker' ? (
              <div className="alert alert-secondary small mb-0">
                Logged in as <strong>{user.role}</strong>. Switch to a Job Seeker account to apply for jobs.
              </div>
            ) : alreadyApplied ? (
              <div className="text-center py-3">
                <i className="bi bi-check-circle-fill text-success fs-1 mb-2 d-block"></i>
                <h6 className="fw-bold">Application Submitted</h6>
                <p className="small text-muted mb-3">You have already applied for this role.</p>
                <Link to="/my-applications" className="btn btn-outline-primary btn-sm w-100">
                  Track Status
                </Link>
              </div>
            ) : (
              <form onSubmit={handleApply}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Attached PDF Resume</label>
                  {profile?.resume_url ? (
                    <div className="p-2 bg-light rounded border d-flex justify-content-between align-items-center small">
                      <span className="text-truncate me-2">
                        <i className="bi bi-file-earmark-pdf-fill text-danger me-1"></i>
                        {profile.resume_filename || 'Uploaded_Resume.pdf'}
                      </span>
                      <a
                        href={`${API_BASE_URL}${profile.resume_url}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary fw-semibold text-decoration-none"
                      >
                        View
                      </a>
                    </div>
                  ) : (
                    <div className="alert alert-warning small py-2 mb-0">
                      No resume uploaded yet.{' '}
                      <Link to="/seeker/profile" className="fw-bold">
                        Upload PDF Resume first
                      </Link>
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">Cover Letter (Optional)</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Briefly explain why you are a great fit..."
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 fw-semibold py-2"
                  disabled={applying || !profile?.resume_url}
                >
                  {applying ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            )}
          </div>

          {/* Company Card */}
          {job.company && (
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h6 className="fw-bold text-uppercase text-muted small mb-3">About the Employer</h6>
              <h5 className="fw-bold mb-1">{job.company.name}</h5>
              <p className="small text-primary mb-2">{job.company.industry}</p>
              <p className="small text-secondary mb-3">{job.company.description}</p>
              <ul className="list-unstyled small text-muted mb-0 d-flex flex-column gap-2">
                {job.company.location && (
                  <li><i className="bi bi-geo-alt me-2"></i>{job.company.location}</li>
                )}
                {job.company.company_size && (
                  <li><i className="bi bi-people me-2"></i>{job.company.company_size}</li>
                )}
                {job.company.website && (
                  <li>
                    <i className="bi bi-link-45deg me-2"></i>
                    <a href={job.company.website} target="_blank" rel="noreferrer">
                      Company Website
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;
