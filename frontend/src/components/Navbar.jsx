import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardRoute = () => {
    if (!user) return '/';
    if (user.role === 'admin') return '/admin/dashboard';
    if (user.role === 'employer') return '/employer/dashboard';
    return '/seeker/dashboard';
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top shadow-sm py-3">
      <div className="container">
        <Link className="navbar-brand navbar-brand-logo d-flex align-items-center text-primary fs-4" to="/">
          <i className="bi bi-briefcase-fill me-2"></i>
          <span>Hire<span className="text-dark">Sphere</span></span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-lg-2">
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/jobs">
                Browse Jobs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/search">
                Advanced Search
              </NavLink>
            </li>

            {user?.role === 'job_seeker' && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link fw-medium" to="/my-applications">
                    My Applications
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link fw-medium" to="/saved-jobs">
                    Saved Jobs
                  </NavLink>
                </li>
              </>
            )}

            {user?.role === 'employer' && (
              <li className="nav-item">
                <NavLink className="nav-link fw-medium" to="/employer/post-job">
                  Post a Job
                </NavLink>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            {!user ? (
              <>
                <Link to="/login" className="btn btn-outline-primary px-3 fw-medium">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary px-3 fw-medium">
                  Register
                </Link>
              </>
            ) : (
              <div className="dropdown">
                <button
                  className="btn btn-light border dropdown-toggle d-flex align-items-center gap-2 px-3"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-person-circle text-primary fs-5"></i>
                  <span className="fw-medium">{user.full_name}</span>
                  <span className="badge bg-primary-subtle text-primary text-capitalize">
                    {user.role.replace('_', ' ')}
                  </span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2">
                  <li>
                    <Link className="dropdown-item py-2" to={getDashboardRoute()}>
                      <i className="bi bi-speedometer2 me-2 text-primary"></i>Dashboard
                    </Link>
                  </li>
                  {user.role === 'job_seeker' && (
                    <li>
                      <Link className="dropdown-item py-2" to="/seeker/profile">
                        <i className="bi bi-person-badge me-2 text-primary"></i>My Profile & Resume
                      </Link>
                    </li>
                  )}
                  {user.role === 'employer' && (
                    <li>
                      <Link className="dropdown-item py-2" to="/employer/company">
                        <i className="bi bi-building me-2 text-primary"></i>Company Profile
                      </Link>
                    </li>
                  )}
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item py-2 text-danger" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i>Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;




