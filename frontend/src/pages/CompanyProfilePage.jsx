import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const CompanyProfilePage = () => {
  const [form, setForm] = useState({
    name: '',
    industry: '',
    website: '',
    location: '',
    company_size: '',
    founded_year: '',
    description: '',
    designation: '',
    phone: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const res = await api.get('/api/employers/profile');
        const emp = res.data;
        const comp = emp.company || {};
        setForm({
          name: comp.name || '',
          industry: comp.industry || '',
          website: comp.website || '',
          location: comp.location || '',
          company_size: comp.company_size || '',
          founded_year: comp.founded_year || '',
          description: comp.description || '',
          designation: emp.designation || '',
          phone: emp.phone || '',
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompany();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      await api.put('/api/employers/company', {
        ...form,
        founded_year: form.founded_year ? Number(form.founded_year) : null,
      });
      setMessage({ type: 'success', text: 'Company profile updated successfully!' });
    } catch (err) {
      setMessage({
        type: 'danger',
        text: err.response?.data?.detail || 'Failed to save company profile.',
      });
    } finally {
      setSaving(false);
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
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="mb-3">
            <Link to="/employer/dashboard" className="text-decoration-none text-muted small">
              <i className="bi bi-arrow-left me-1"></i>Back to Employer Dashboard
            </Link>
          </div>

          <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
            <h3 className="fw-bold mb-1">Company Profile Management</h3>
            <p className="text-muted small mb-4">
              Build your employer brand so job seekers learn about your culture and mission.
            </p>

            {message.text && (
              <div className={`alert alert-${message.type} rounded-3`}>{message.text}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Company Name *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Industry Sector</label>
                  <input
                    type="text"
                    name="industry"
                    className="form-control"
                    placeholder="e.g., Cloud Computing & AI"
                    value={form.industry}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Headquarters Location</label>
                  <input
                    type="text"
                    name="location"
                    className="form-control"
                    placeholder="e.g., San Francisco, CA"
                    value={form.location}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Official Website</label>
                  <input
                    type="url"
                    name="website"
                    className="form-control"
                    placeholder="https://yourcompany.com"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Company Size</label>
                  <select
                    name="company_size"
                    className="form-select"
                    value={form.company_size}
                    onChange={handleChange}
                  >
                    <option value="">Select Size</option>
                    <option value="1-10 Employees">1-10 Employees</option>
                    <option value="11-50 Employees">11-50 Employees</option>
                    <option value="51-200 Employees">51-200 Employees</option>
                    <option value="200-500 Employees">200-500 Employees</option>
                    <option value="500-1000 Employees">500-1000 Employees</option>
                    <option value="1000+ Employees">1000+ Employees</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Founded Year</label>
                  <input
                    type="number"
                    name="founded_year"
                    className="form-control"
                    placeholder="e.g., 2018"
                    value={form.founded_year}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Your Recruiter Designation</label>
                  <input
                    type="text"
                    name="designation"
                    className="form-control"
                    placeholder="e.g., Talent Acquisition Lead"
                    value={form.designation}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Recruiter Contact Phone</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    placeholder="+1 (555) 987-6543"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Company Overview & Culture</label>
                  <textarea
                    name="description"
                    rows="5"
                    className="form-control"
                    placeholder="Tell candidates about your products, engineering culture, and benefits..."
                    value={form.description}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="col-12 pt-2">
                  <button
                    type="submit"
                    className="btn btn-primary px-5 fw-semibold"
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : 'Save Company Profile'}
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

export default CompanyProfilePage;
