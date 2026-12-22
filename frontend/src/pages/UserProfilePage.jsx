import React, { useState, useEffect } from 'react';
import api, { API_BASE_URL } from '../services/api';
import { useAuth } from '../context/AuthContext';

const UserProfilePage = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    full_name: user?.full_name || '',
    headline: '',
    phone: '',
    location: '',
    experience_years: 0,
    skills: '',
    education: '',
    bio: '',
    linkedin_url: '',
    portfolio_url: '',
  });
  const [resumeInfo, setResumeInfo] = useState({ url: '', filename: '' });
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get('/api/users/profile');
        const p = res.data;
        setForm({
          full_name: p.user?.full_name || user?.full_name || '',
          headline: p.headline || '',
          phone: p.phone || '',
          location: p.location || '',
          experience_years: p.experience_years || 0,
          skills: p.skills || '',
          education: p.education || '',
          bio: p.bio || '',
          linkedin_url: p.linkedin_url || '',
          portfolio_url: p.portfolio_url || '',
        });
        setResumeInfo({
          url: p.resume_url || '',
          filename: p.resume_filename || '',
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await api.put('/api/users/profile', {
        ...form,
        experience_years: Number(form.experience_years) || 0,
      });
      if (res.data.user) {
        setUser(res.data.user);
        localStorage.setItem('user', JSON.stringify(res.data.user));
      }
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMessage({
        type: 'danger',
        text: err.response?.data?.detail || 'Failed to update profile.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    setUploading(true);
    setMessage({ type: '', text: '' });
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const res = await api.post('/api/users/upload-resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setResumeInfo({
        url: res.data.resume_url,
        filename: res.data.resume_filename,
      });
      setSelectedFile(null);
      setMessage({ type: 'success', text: 'PDF Resume uploaded successfully!' });
    } catch (err) {
      setMessage({
        type: 'danger',
        text: err.response?.data?.detail || 'Failed to upload PDF resume.',
      });
    } finally {
      setUploading(false);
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
      <h2 className="fw-bold mb-1">My Professional Profile & Resume</h2>
      <p className="text-muted mb-4">Keep your skills and PDF resume up to date for recruiters</p>

      {message.text && (
        <div className={`alert alert-${message.type} rounded-3`}>{message.text}</div>
      )}

      <div className="row g-4">
        {/* Resume Upload Card */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h5 className="fw-bold mb-3">
              <i className="bi bi-file-earmark-pdf-fill text-danger me-2"></i>Resume (PDF Only)
            </h5>
            <p className="small text-muted">
              Upload a PDF resume (max 5MB). Employers will view and download this file when you apply.
            </p>

            {resumeInfo.url && (
              <div className="p-3 bg-light rounded-3 border mb-3">
                <div className="small fw-semibold text-truncate mb-2">
                  Current: {resumeInfo.filename || 'Resume.pdf'}
                </div>
                <a
                  href={`${API_BASE_URL}${resumeInfo.url}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-primary w-100"
                >
                  <i className="bi bi-eye me-1"></i>Preview Uploaded PDF
                </a>
              </div>
            )}

            <form onSubmit={handleResumeUpload}>
              <div className="mb-3">
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  className="form-control form-control-sm"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary w-100 fw-semibold"
                disabled={uploading || !selectedFile}
              >
                {uploading ? 'Uploading...' : 'Upload PDF Resume'}
              </button>
            </form>
          </div>
        </div>

        {/* Profile Form */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
            <h5 className="fw-bold mb-4">Personal & Career Details</h5>
            <form onSubmit={handleProfileSave}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    name="full_name"
                    className="form-control"
                    value={form.full_name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Professional Headline</label>
                  <input
                    type="text"
                    name="headline"
                    className="form-control"
                    placeholder="e.g., Full Stack Python & React Developer"
                    value={form.headline}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    placeholder="+1 (555) 123-4567"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-5">
                  <label className="form-label fw-semibold">Current Location</label>
                  <input
                    type="text"
                    name="location"
                    className="form-control"
                    placeholder="Austin, TX"
                    value={form.location}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label fw-semibold">Experience (Yrs)</label>
                  <input
                    type="number"
                    min="0"
                    name="experience_years"
                    className="form-control"
                    value={form.experience_years}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Key Skills (Comma separated)</label>
                  <input
                    type="text"
                    name="skills"
                    className="form-control"
                    placeholder="Python, FastAPI, React, MySQL, Bootstrap 5, Docker"
                    value={form.skills}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Education</label>
                  <input
                    type="text"
                    name="education"
                    className="form-control"
                    placeholder="B.S. in Computer Science - State University"
                    value={form.education}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">LinkedIn URL</label>
                  <input
                    type="url"
                    name="linkedin_url"
                    className="form-control"
                    placeholder="https://linkedin.com/in/username"
                    value={form.linkedin_url}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Portfolio / GitHub URL</label>
                  <input
                    type="url"
                    name="portfolio_url"
                    className="form-control"
                    placeholder="https://github.com/username"
                    value={form.portfolio_url}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Professional Summary / Bio</label>
                  <textarea
                    name="bio"
                    rows="4"
                    className="form-control"
                    placeholder="Summarize your career achievements and technical strengths..."
                    value={form.bio}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="col-12 pt-2">
                  <button
                    type="submit"
                    className="btn btn-primary px-5 fw-semibold"
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : 'Save Profile'}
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

export default UserProfilePage;
