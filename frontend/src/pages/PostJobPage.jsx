import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const PostJobPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    category: 'Software Development',
    location: '',
    job_type: 'Full-Time',
    salary_min: '',
    salary_max: '',
    experience_min: 0,
    experience_max: '',
    vacancies: 1,
    skills_required: '',
    description: '',
    requirements: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        salary_min: form.salary_min ? Number(form.salary_min) : null,
        salary_max: form.salary_max ? Number(form.salary_max) : null,
        experience_min: Number(form.experience_min) || 0,
        experience_max: form.experience_max ? Number(form.experience_max) : null,
        vacancies: Number(form.vacancies) || 1,
      };
      await api.post('/api/jobs', payload);
      navigate('/employer/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to publish job posting.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="mb-3">
            <Link to="/employer/dashboard" className="text-decoration-none text-muted small">
              <i className="bi bi-arrow-left me-1"></i>Back to Employer Dashboard
            </Link>
          </div>

          <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
            <h3 className="fw-bold mb-1">Post a New Job Vacancy</h3>
            <p className="text-muted small mb-4">
              Provide clear role details, required skills, and compensation to attract qualified candidates.
            </p>

            {error && <div className="alert alert-danger small">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-8">
                  <label className="form-label fw-semibold">Job Title *</label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    placeholder="e.g., Senior Python Full Stack Developer"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Employment Type *</label>
                  <select
                    name="job_type"
                    className="form-select"
                    value={form.job_type}
                    onChange={handleChange}
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Remote">Remote</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Category *</label>
                  <select
                    name="category"
                    className="form-select"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option value="Software Development">Software Development</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Data & Analytics">Data & Analytics</option>
                    <option value="Cloud & DevOps">Cloud & DevOps</option>
                    <option value="Design & Creative">Design & Creative</option>
                    <option value="Product Management">Product Management</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="Marketing & Sales">Marketing & Sales</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Location *</label>
                  <input
                    type="text"
                    name="location"
                    className="form-control"
                    placeholder="e.g., San Francisco, CA or Remote"
                    value={form.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Min Annual Salary ($)</label>
                  <input
                    type="number"
                    name="salary_min"
                    className="form-control"
                    placeholder="90000"
                    value={form.salary_min}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Max Annual Salary ($)</label>
                  <input
                    type="number"
                    name="salary_max"
                    className="form-control"
                    placeholder="130000"
                    value={form.salary_max}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Number of Vacancies *</label>
                  <input
                    type="number"
                    min="1"
                    name="vacancies"
                    className="form-control"
                    value={form.vacancies}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Min Experience (Yrs)</label>
                  <input
                    type="number"
                    min="0"
                    name="experience_min"
                    className="form-control"
                    value={form.experience_min}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Max Experience (Yrs)</label>
                  <input
                    type="number"
                    min="0"
                    name="experience_max"
                    className="form-control"
                    placeholder="Optional"
                    value={form.experience_max}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Required Skills</label>
                  <input
                    type="text"
                    name="skills_required"
                    className="form-control"
                    placeholder="Python, FastAPI, React, MySQL"
                    value={form.skills_required}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Job Description *</label>
                  <textarea
                    name="description"
                    rows="5"
                    className="form-control"
                    placeholder="Describe responsibilities, team structure, and mission..."
                    value={form.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Qualifications & Requirements</label>
                  <textarea
                    name="requirements"
                    rows="4"
                    className="form-control"
                    placeholder="- Bachelor's degree or equivalent experience&#10;- Proficiency in REST APIs..."
                    value={form.requirements}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="col-12 pt-3">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg px-5 fw-semibold"
                    disabled={submitting}
                  >
                    {submitting ? 'Publishing...' : 'Publish Job Posting'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostJobPage;
