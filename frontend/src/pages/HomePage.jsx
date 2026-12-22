
// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import api from '../services/api';
// import JobCard from '../components/JobCard';
// import { useAuth } from '../context/AuthContext';

// const CATEGORIES = [
//   { name: 'Software Development', icon: 'bi-code-slash', count: '120+ Jobs' },
//   { name: 'Web Development', icon: 'bi-globe2', count: '85+ Jobs' },
//   { name: 'Data & Analytics', icon: 'bi-bar-chart-line', count: '64+ Jobs' },
//   { name: 'Cloud & DevOps', icon: 'bi-cloud-check', count: '48+ Jobs' },
//   { name: 'Design & Creative', icon: 'bi-palette', count: '52+ Jobs' },
//   { name: 'Product Management', icon: 'bi-kanban', count: '39+ Jobs' },
//   { name: 'Cybersecurity', icon: 'bi-shield-lock', count: '31+ Jobs' },
//   { name: 'Marketing & Sales', icon: 'bi-megaphone', count: '74+ Jobs' },
// ];

// const HomePage = () => {
//   const [title, setTitle] = useState('');
//   const [location, setLocation] = useState('');
//   const [latestJobs, setLatestJobs] = useState([]);
//   const [companies, setCompanies] = useState([]);
//   const [savedJobIds, setSavedJobIds] = useState(new Set());
//   const [loading, setLoading] = useState(true);
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [jobsRes, compRes] = await Promise.all([
//           api.get('/api/jobs'),
//           api.get('/api/employers/companies'),
//         ]);
//         setLatestJobs(jobsRes.data.slice(0, 6));
//         setCompanies(compRes.data.slice(0, 4));

//         if (user?.role === 'job_seeker') {
//           const savedRes = await api.get('/api/users/saved-jobs');
//           setSavedJobIds(new Set(savedRes.data.map((s) => s.job_id)));
//         }
//       } catch (err) {
//         console.error('Error loading homepage data:', err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [user]);

//   const handleQuickSearch = (e) => {
//     e.preventDefault();
//     const params = new URLSearchParams();
//     if (title.trim()) params.set('title', title.trim());
//     if (location.trim()) params.set('location', location.trim());
//     navigate(`/search?${params.toString()}`);
//   };

//   const handleToggleSave = async (jobId) => {
//     try {
//       const res = await api.post(`/api/users/saved-jobs/${jobId}`);
//       setSavedJobIds((prev) => {
//         const next = new Set(prev);
//         if (res.data.saved) next.add(jobId);
//         else next.delete(jobId);
//         return next;
//       });
//     } catch (err) {
//       alert(err.response?.data?.detail || 'Could not update saved jobs');
//     }
//   };

//   return (
//     <div>
//       {/* Hero Section with Modern Tech Office Background */}
//       <section
//         className="hero-section position-relative text-white"
//         style={{
//           backgroundImage: `linear-gradient(90deg, rgba(12, 25, 56, 0.58) 0%, rgba(16, 36, 78, 0.74) 50%, rgba(12, 25, 56, 0.84) 100%), url("https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80")`,
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           backgroundRepeat: 'no-repeat',
//           padding: '5.5rem 0',
//           overflow: 'hidden',
//         }}
//       >
//         <div className="container position-relative" style={{ zIndex: 2 }}>
//           <div className="row justify-content-center text-center align-items-center">
//             <div className="col-lg-8">
//               <h1 className="display-4 fw-bold mb-3">
//                 Find Your Next Dream Career With Top Global Employers
//               </h1>
//               <p className="lead text-light opacity-90 mb-4">
//                 Explore thousands of verified roles, upload your resume in seconds, and track every application in real time.
//               </p>

//               {/* Quick Search Bar */}
//               <form
//                 onSubmit={handleQuickSearch}
//                 className="bg-white p-2 p-md-3 rounded-4 shadow-lg text-start mx-auto"
//                 style={{ maxWidth: '800px' }}
//               >
//                 <div className="row g-2 align-items-center">
//                   <div className="col-md-5">
//                     <div className="input-group">
//                       <span className="input-group-text bg-transparent border-0 text-primary">
//                         <i className="bi bi-search"></i>
//                       </span>
//                       <input
//                         type="text"
//                         className="form-control border-0 shadow-none bg-white text-dark"
//                         placeholder="Job title, skill, or keyword..."
//                         value={title}
//                         onChange={(e) => setTitle(e.target.value)}
//                       />
//                     </div>
//                   </div>
//                   <div className="col-md-4 border-start-md">
//                     <div className="input-group">
//                       <span className="input-group-text bg-transparent border-0 text-primary">
//                         <i className="bi bi-geo-alt"></i>
//                       </span>
//                       <input
//                         type="text"
//                         className="form-control border-0 shadow-none bg-white text-dark"
//                         placeholder="City, state, or Remote"
//                         value={location}
//                         onChange={(e) => setLocation(e.target.value)}
//                       />
//                     </div>
//                   </div>
//                   <div className="col-md-3 d-grid">
//                     <button type="submit" className="btn btn-primary btn-lg fw-semibold rounded-3">
//                       Search Jobs
//                     </button>
//                   </div>
//                 </div>
//               </form>

//               <div className="d-flex flex-wrap justify-content-center gap-4 mt-4 pt-2 small text-light">
//                 <span><i className="bi bi-check-circle-fill text-info me-1"></i>Verified Companies</span>
//                 <span><i className="bi bi-check-circle-fill text-info me-1"></i>One-Click PDF Apply</span>
//                 <span><i className="bi bi-check-circle-fill text-info me-1"></i>Direct Employer Updates</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Side Stylish Quote pushed cleanly to the far right */}
//         <div
//           className="d-none d-xl-block position-absolute top-50 text-center"
//           style={{
//             right: '3%',
//             maxWidth: '220px',
//             fontFamily: 'Georgia, "Brush Script MT", cursive, serif',
//             fontStyle: 'italic',
//             fontSize: '1.75rem',
//             lineHeight: 1.35,
//             color: 'rgba(255, 255, 255, 0.92)',
//             transform: 'translateY(-50%) rotate(-5deg)',
//             textShadow: '0 4px 14px rgba(0, 0, 0, 0.55)',
//             userSelect: 'none',
//             zIndex: 1,
//           }}
//         >
//           Dream Big <br /> Grow Your Career
//         </div>
//       </section>

//       {/* Popular Categories */}
//       <section className="py-5">
//         <div className="container">
//           <div className="d-flex justify-content-between align-items-end mb-4">
//             <div>
//               <h2 className="fw-bold mb-1">Explore by Category</h2>
//               <p className="text-muted mb-0">Browse high-demand roles tailored to your expertise</p>
//             </div>
//             <Link to="/jobs" className="btn btn-outline-primary btn-sm">
//               All Categories
//             </Link>
//           </div>

//           <div className="row g-3">
//             {CATEGORIES.map((cat, index) => (
//               <div className="col-6 col-md-4 col-lg-3" key={index}>
//                 <div
//                   className="category-card p-3 h-100 d-flex align-items-center gap-3"
//                   onClick={() => navigate(`/search?category=${encodeURIComponent(cat.name)}`)}
//                 >
//                   <div className="company-avatar">
//                     <i className={`bi ${cat.icon}`}></i>
//                   </div>
//                   <div>
//                     <h6 className="fw-bold mb-1 text-dark">{cat.name}</h6>
//                     <span className="small text-muted">{cat.count}</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Latest Job Listings */}
//       <section className="py-5 bg-white border-top border-bottom">
//         <div className="container">
//           <div className="d-flex justify-content-between align-items-end mb-4">
//             <div>
//               <h2 className="fw-bold mb-1">Latest Job Openings</h2>
//               <p className="text-muted mb-0">Fresh opportunities posted by top employers</p>
//             </div>
//             <Link to="/jobs" className="btn btn-primary">
//               View All Jobs <i className="bi bi-arrow-right ms-1"></i>
//             </Link>
//           </div>

//           {loading ? (
//             <div className="text-center py-5">
//               <div className="spinner-border text-primary" role="status"></div>
//             </div>
//           ) : latestJobs.length === 0 ? (
//             <div className="alert alert-info">No jobs available right now. Check back soon!</div>
//           ) : (
//             <div className="row g-4">
//               {latestJobs.map((job) => (
//                 <div className="col-md-6 col-lg-4" key={job.id}>
//                   <JobCard
//                     job={job}
//                     showSaveButton={user?.role === 'job_seeker'}
//                     isSaved={savedJobIds.has(job.id)}
//                     onToggleSave={handleToggleSave}
//                   />
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Featured Companies */}
//       <section className="py-5">
//         <div className="container">
//           <div className="text-center mb-4">
//             <h2 className="fw-bold mb-1">Featured Hiring Companies</h2>
//             <p className="text-muted">Organizations actively recruiting talent on HireSphere</p>
//           </div>

//           <div className="row g-4">
//             {companies.map((comp) => (
//               <div className="col-md-6 col-lg-3" key={comp.id}>
//                 <div className="card border-0 shadow-sm h-100 rounded-4 p-4 text-center">
//                   <div className="company-avatar mx-auto mb-3" style={{ width: 60, height: 60 }}>
//                     <i className="bi bi-buildings fs-4"></i>
//                   </div>
//                   <h5 className="fw-bold mb-1">{comp.name}</h5>
//                   <p className="small text-primary fw-medium mb-2">{comp.industry || 'Technology'}</p>
//                   <p className="small text-muted mb-3">
//                     <i className="bi bi-geo-alt me-1"></i>
//                     {comp.location || 'Global / Remote'}
//                   </p>
//                   <Link
//                     to={`/search?title=${encodeURIComponent(comp.name.split(' ')[0])}`}
//                     className="btn btn-outline-primary btn-sm mt-auto"
//                   >
//                     Explore Open Roles
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default HomePage;



import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import JobCard from '../components/JobCard';
import { useAuth } from '../context/AuthContext';
import heroBg from '../public/hero-bg.png';

const CATEGORIES = [
  { name: 'Software Development', icon: 'bi-code-slash', count: '120+ Jobs' },
  { name: 'Web Development', icon: 'bi-globe2', count: '85+ Jobs' },
  { name: 'Data & Analytics', icon: 'bi-bar-chart-line', count: '64+ Jobs' },
  { name: 'Cloud & DevOps', icon: 'bi-cloud-check', count: '48+ Jobs' },
  { name: 'Design & Creative', icon: 'bi-palette', count: '52+ Jobs' },
  { name: 'Product Management', icon: 'bi-kanban', count: '39+ Jobs' },
  { name: 'Cybersecurity', icon: 'bi-shield-lock', count: '31+ Jobs' },
  { name: 'Marketing & Sales', icon: 'bi-megaphone', count: '74+ Jobs' },
];

const HomePage = () => {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [latestJobs, setLatestJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [savedJobIds, setSavedJobIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, compRes] = await Promise.all([
          api.get('/api/jobs'),
          api.get('/api/employers/companies'),
        ]);
        setLatestJobs(jobsRes.data.slice(0, 6));
        setCompanies(compRes.data.slice(0, 4));

        if (user?.role === 'job_seeker') {
          const savedRes = await api.get('/api/users/saved-jobs');
          setSavedJobIds(new Set(savedRes.data.map((s) => s.job_id)));
        }
      } catch (err) {
        console.error('Error loading homepage data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (title.trim()) params.set('title', title.trim());
    if (location.trim()) params.set('location', location.trim());
    navigate(`/search?${params.toString()}`);
  };

  const handleToggleSave = async (jobId) => {
    try {
      const res = await api.post(`/api/users/saved-jobs/${jobId}`);
      setSavedJobIds((prev) => {
        const next = new Set(prev);
        if (res.data.saved) next.add(jobId);
        else next.delete(jobId);
        return next;
      });
    } catch (err) {
      alert(err.response?.data?.detail || 'Could not update saved jobs');
    }
  };

  return (
    <div>
      {/* Hero Section with Your Local hero-bg.png Image */}
      <section
        className="hero-section position-relative text-white"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(12, 25, 56, 0.45) 0%, rgba(16, 36, 78, 0.68) 50%, rgba(12, 25, 56, 0.80) 100%), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          padding: '5.5rem 0',
          overflow: 'hidden',
        }}
      >
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row justify-content-center text-center align-items-center">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-3">
                Find Your Next Dream Career With Top Global Employers
              </h1>
              <p className="lead text-light opacity-90 mb-4">
                Explore thousands of verified roles, upload your resume in seconds, and track every application in real time.
              </p>

              {/* Quick Search Bar */}
              <form
                onSubmit={handleQuickSearch}
                className="bg-white p-2 p-md-3 rounded-4 shadow-lg text-start mx-auto"
                style={{ maxWidth: '800px' }}
              >
                <div className="row g-2 align-items-center">
                  <div className="col-md-5">
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-0 text-primary">
                        <i className="bi bi-search"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control border-0 shadow-none bg-white text-dark"
                        placeholder="Job title, skill, or keyword..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-4 border-start-md">
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-0 text-primary">
                        <i className="bi bi-geo-alt"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control border-0 shadow-none bg-white text-dark"
                        placeholder="City, state, or Remote"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-3 d-grid">
                    <button type="submit" className="btn btn-primary btn-lg fw-semibold rounded-3">
                      Search Jobs
                    </button>
                  </div>
                </div>
              </form>

              <div className="d-flex flex-wrap justify-content-center gap-4 mt-4 pt-2 small text-light">
                <span><i className="bi bi-check-circle-fill text-info me-1"></i>Verified Companies</span>
                <span><i className="bi bi-check-circle-fill text-info me-1"></i>One-Click PDF Apply</span>
                <span><i className="bi bi-check-circle-fill text-info me-1"></i>Direct Employer Updates</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Stylish Quote pushed cleanly to the far right */}
        <div
          className="d-none d-xl-block position-absolute top-50 text-center"
          style={{
            right: '3%',
            maxWidth: '220px',
            fontFamily: 'Georgia, "Brush Script MT", cursive, serif',
            fontStyle: 'italic',
            fontSize: '1.75rem',
            lineHeight: 1.35,
            color: 'rgba(255, 255, 255, 0.92)',
            transform: 'translateY(-50%) rotate(-5deg)',
            textShadow: '0 4px 14px rgba(0, 0, 0, 0.55)',
            userSelect: 'none',
            zIndex: 1,
          }}
        >
          Dream Big <br /> Grow Your Career
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h2 className="fw-bold mb-1">Explore by Category</h2>
              <p className="text-muted mb-0">Browse high-demand roles tailored to your expertise</p>
            </div>
            <Link to="/jobs" className="btn btn-outline-primary btn-sm">
              All Categories
            </Link>
          </div>

          <div className="row g-3">
            {CATEGORIES.map((cat, index) => (
              <div className="col-6 col-md-4 col-lg-3" key={index}>
                <div
                  className="category-card p-3 h-100 d-flex align-items-center gap-3"
                  onClick={() => navigate(`/search?category=${encodeURIComponent(cat.name)}`)}
                >
                  <div className="company-avatar">
                    <i className={`bi ${cat.icon}`}></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1 text-dark">{cat.name}</h6>
                    <span className="small text-muted">{cat.count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Job Listings */}
      <section className="py-5 bg-white border-top border-bottom">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h2 className="fw-bold mb-1">Latest Job Openings</h2>
              <p className="text-muted mb-0">Fresh opportunities posted by top employers</p>
            </div>
            <Link to="/jobs" className="btn btn-primary">
              View All Jobs <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : latestJobs.length === 0 ? (
            <div className="alert alert-info">No jobs available right now. Check back soon!</div>
          ) : (
            <div className="row g-4">
              {latestJobs.map((job) => (
                <div className="col-md-6 col-lg-4" key={job.id}>
                  <JobCard
                    job={job}
                    showSaveButton={user?.role === 'job_seeker'}
                    isSaved={savedJobIds.has(job.id)}
                    onToggleSave={handleToggleSave}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Companies */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-1">Featured Hiring Companies</h2>
            <p className="text-muted">Organizations actively recruiting talent on HireSphere</p>
          </div>

          <div className="row g-4">
            {companies.map((comp) => (
              <div className="col-md-6 col-lg-3" key={comp.id}>
                <div className="card border-0 shadow-sm h-100 rounded-4 p-4 text-center">
                  <div className="company-avatar mx-auto mb-3" style={{ width: 60, height: 60 }}>
                    <i className="bi bi-buildings fs-4"></i>
                  </div>
                  <h5 className="fw-bold mb-1">{comp.name}</h5>
                  <p className="small text-primary fw-medium mb-2">{comp.industry || 'Technology'}</p>
                  <p className="small text-muted mb-3">
                    <i className="bi bi-geo-alt me-1"></i>
                    {comp.location || 'Global / Remote'}
                  </p>
                  <Link
                    to={`/search?title=${encodeURIComponent(comp.name.split(' ')[0])}`}
                    className="btn btn-outline-primary btn-sm mt-auto"
                  >
                    Explore Open Roles
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;