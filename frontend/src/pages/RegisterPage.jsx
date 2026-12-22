import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const [role, setRole] = useState('job_seeker');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payload = {
        full_name: fullName,
        email,
        password,
        role,
        company_name: role === 'employer' ? companyName : null,
      };
      const newUser = await register(payload);
      if (newUser.role === 'employer') navigate('/employer/dashboard');
      else navigate('/seeker/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5">
            <div className="text-center mb-4">
              <h3 className="fw-bold">Create Your Account</h3>
              <p className="text-muted small">Join HireSphere as a Job Seeker or Hiring Employer</p>
            </div>

            {/* Role Toggle Buttons */}
            <div className="btn-group w-100 mb-4" role="group">
              <button
                type="button"
                className={`btn py-2 fw-semibold ${
                  role === 'job_seeker' ? 'btn-primary' : 'btn-outline-primary'
                }`}
                onClick={() => setRole('job_seeker')}
              >
                <i className="bi bi-person-workspace me-2"></i>I&apos;m a Job Seeker
              </button>
              <button
                type="button"
                className={`btn py-2 fw-semibold ${
                  role === 'employer' ? 'btn-primary' : 'btn-outline-primary'
                }`}
                onClick={() => setRole('employer')}
              >
                <i className="bi bi-building me-2"></i>I&apos;m an Employer
              </button>
            </div>

            {error && (
              <div className="alert alert-danger py-2 small" role="alert">
                <i className="bi bi-exclamation-circle me-2"></i>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-medium">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., Jordan Taylor"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              {role === 'employer' && (
                <div className="mb-3">
                  <label className="form-label fw-medium">Company / Organization Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g., Acme Cloud Technologies"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="mb-3">
                <label className="form-label fw-medium">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium">Password (min 6 characters)</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Create a strong password"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 fw-semibold"
                disabled={submitting}
              >
                {submitting ? 'Creating Account...' : 'Register Now'}
              </button>
            </form>

            <p className="text-center small text-muted mt-4 mb-0">
              Already have an account?{' '}
              <Link to="/login" className="text-primary fw-semibold text-decoration-none">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
