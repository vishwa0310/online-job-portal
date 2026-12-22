import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import JobCard from '../components/JobCard';

const SavedJobsPage = () => {
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSaved = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/users/saved-jobs');
      setSavedItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSaved();
  }, []);

  const handleRemoveSaved = async (jobId) => {
    try {
      await api.post(`/api/users/saved-jobs/${jobId}`);
      setSavedItems((prev) => prev.filter((item) => item.job_id !== jobId));
    } catch (err) {
      alert('Failed to remove saved job');
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Saved Favorite Jobs</h2>
          <p className="text-muted mb-0">Bookmarked opportunities ready when you are</p>
        </div>
        <Link to="/jobs" className="btn btn-outline-primary">
          Explore More Jobs
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : savedItems.length === 0 ? (
        <div className="card border-0 shadow-sm p-5 text-center rounded-4">
          <i className="bi bi-heart fs-1 text-muted mb-3"></i>
          <h5>No Saved Jobs Yet</h5>
          <p className="text-muted small mb-3">
            Click the heart icon on any job card to bookmark it for later.
          </p>
          <div>
            <Link to="/jobs" className="btn btn-primary">
              Browse Jobs
            </Link>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {savedItems.map((item) =>
            item.job ? (
              <div className="col-md-6 col-lg-4" key={item.id}>
                <JobCard
                  job={item.job}
                  showSaveButton={true}
                  isSaved={true}
                  onToggleSave={handleRemoveSaved}
                />
              </div>
            ) : null
          )}
        </div>
      )}
    </div>
  );
};

export default SavedJobsPage;
