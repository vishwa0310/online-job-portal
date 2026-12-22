import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job, isSaved = false, onToggleSave, showSaveButton = false }) => {
  const companyName = job.company?.name || 'Verified Employer';
  const initials = companyName
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const skillsList = job.skills_required
    ? job.skills_required.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 4)
    : [];

  const formatSalary = () => {
    if (job.salary_min && job.salary_max) {
      return `$${Number(job.salary_min).toLocaleString()} - $${Number(job.salary_max).toLocaleString()}/yr`;
    }
    if (job.salary_min) return `From $${Number(job.salary_min).toLocaleString()}/yr`;
    return 'Competitive Salary';
  };

  return (
    <div className="card job-card h-100 p-3 p-md-4">
      <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
        <div className="d-flex align-items-center gap-3">
          <div className="company-avatar">{initials || 'CO'}</div>
          <div>
            <h5 className="card-title mb-1 fw-bold">
              <Link to={`/jobs/${job.id}`} className="text-decoration-none text-dark stretched-link">
                {job.title}
              </Link>
            </h5>
            <p className="mb-0 text-muted small fw-medium">{companyName}</p>
          </div>
        </div>

        {showSaveButton && onToggleSave && (
          <button
            type="button"
            className={`btn btn-sm position-relative z-2 ${
              isSaved ? 'btn-danger' : 'btn-outline-secondary'
            }`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleSave(job.id);
            }}
            title={isSaved ? 'Remove from Saved' : 'Save Job'}
          >
            <i className={`bi ${isSaved ? 'bi-heart-fill' : 'bi-heart'}`}></i>
          </button>
        )}
      </div>

      <div className="d-flex flex-wrap gap-2 mb-3 small text-muted">
        <span className="badge bg-primary-subtle text-primary fw-semibold">
          {job.job_type}
        </span>
        <span>
          <i className="bi bi-geo-alt me-1 text-secondary"></i>
          {job.location}
        </span>
        <span>
          <i className="bi bi-cash-stack me-1 text-success"></i>
          {formatSalary()}
        </span>
        <span>
          <i className="bi bi-briefcase me-1 text-secondary"></i>
          {job.experience_min}+ yrs exp
        </span>
      </div>

      <p className="text-secondary small mb-3" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {job.description}
      </p>

      {skillsList.length > 0 && (
        <div className="d-flex flex-wrap gap-1 mb-3">
          {skillsList.map((skill, idx) => (
            <span key={idx} className="skill-badge">
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
        <span className="small text-muted">
          <i className="bi bi-clock me-1"></i>
          {new Date(job.created_at).toLocaleDateString()}
        </span>
        <Link to={`/jobs/${job.id}`} className="btn btn-sm btn-primary px-3 fw-medium position-relative z-2">
          Apply Now <i className="bi bi-arrow-right ms-1"></i>
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
