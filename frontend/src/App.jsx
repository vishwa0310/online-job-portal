// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import ProtectedRoute from './components/ProtectedRoute';

// import HomePage from './pages/HomePage';
// import LoginPage from './pages/LoginPage';
// import RegisterPage from './pages/RegisterPage';
// import JobListingPage from './pages/JobListingPage';
// import JobDetailsPage from './pages/JobDetailsPage';
// import JobSearchPage from './pages/JobSearchPage';
// import JobSeekerDashboard from './pages/JobSeekerDashboard';
// import EmployerDashboard from './pages/EmployerDashboard';
// import AdminDashboard from './pages/AdminDashboard';
// import PostJobPage from './pages/PostJobPage';
// import MyApplicationsPage from './pages/MyApplicationsPage';
// import SavedJobsPage from './pages/SavedJobsPage';
// import UserProfilePage from './pages/UserProfilePage';
// import CompanyProfilePage from './pages/CompanyProfilePage';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <Navbar />
//         <main>
//           <Routes>
//             {/* Public Routes */}
//             <Route path="/" element={<HomePage />} />
//             <Route path="/login" element={<LoginPage />} />
//             <Route path="/register" element={<RegisterPage />} />
//             <Route path="/jobs" element={<JobListingPage />} />
//             <Route path="/jobs/:jobId" element={<JobDetailsPage />} />
//             <Route path="/search" element={<JobSearchPage />} />

//             {/* Job Seeker Protected Routes */}
//             <Route
//               path="/seeker/dashboard"
//               element={
//                 <ProtectedRoute allowedRoles={['job_seeker']}>
//                   <JobSeekerDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/my-applications"
//               element={
//                 <ProtectedRoute allowedRoles={['job_seeker']}>
//                   <MyApplicationsPage />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/saved-jobs"
//               element={
//                 <ProtectedRoute allowedRoles={['job_seeker']}>
//                   <SavedJobsPage />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/seeker/profile"
//               element={
//                 <ProtectedRoute allowedRoles={['job_seeker']}>
//                   <UserProfilePage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Employer Protected Routes */}
//             <Route
//               path="/employer/dashboard"
//               element={
//                 <ProtectedRoute allowedRoles={['employer']}>
//                   <EmployerDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/employer/post-job"
//               element={
//                 <ProtectedRoute allowedRoles={['employer']}>
//                   <PostJobPage />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/employer/company"
//               element={
//                 <ProtectedRoute allowedRoles={['employer']}>
//                   <CompanyProfilePage />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Admin Protected Routes */}
//             <Route
//               path="/admin/dashboard"
//               element={
//                 <ProtectedRoute allowedRoles={['admin']}>
//                   <AdminDashboard />
//                 </ProtectedRoute>
//               }
//             />
//           </Routes>
//         </main>
//         <Footer />
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;





// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import ProtectedRoute from './components/ProtectedRoute';

// import HomePage from './pages/HomePage';
// import LoginPage from './pages/LoginPage';
// import RegisterPage from './pages/RegisterPage';
// import JobListingPage from './pages/JobListingPage';
// import JobDetailsPage from './pages/JobDetailsPage';
// import JobSearchPage from './pages/JobSearchPage';
// import JobSeekerDashboard from './pages/JobSeekerDashboard';
// import EmployerDashboard from './pages/EmployerDashboard';
// import AdminDashboard from './pages/AdminDashboard';
// import PostJobPage from './pages/PostJobPage';
// import MyApplicationsPage from './pages/MyApplicationsPage';
// import SavedJobsPage from './pages/SavedJobsPage';
// import UserProfilePage from './pages/UserProfilePage';
// import CompanyProfilePage from './pages/CompanyProfilePage';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <div className="d-flex flex-column min-vh-100">
//           <Navbar />
//           <main className="flex-grow-1">
//             <Routes>
//               {/* Public Routes */}
//               <Route path="/" element={<HomePage />} />
//               <Route path="/login" element={<LoginPage />} />
//               <Route path="/register" element={<RegisterPage />} />
//               <Route path="/jobs" element={<JobListingPage />} />
//               <Route path="/jobs/:jobId" element={<JobDetailsPage />} />
//               <Route path="/search" element={<JobSearchPage />} />
//               <Route path="/advanced-search" element={<JobSearchPage />} />

//               {/* Job Seeker Protected Routes */}
//               <Route
//                 path="/seeker/dashboard"
//                 element={
//                   <ProtectedRoute allowedRoles={['job_seeker']}>
//                     <JobSeekerDashboard />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/my-applications"
//                 element={
//                   <ProtectedRoute allowedRoles={['job_seeker']}>
//                     <MyApplicationsPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/seeker/applications"
//                 element={
//                   <ProtectedRoute allowedRoles={['job_seeker']}>
//                     <MyApplicationsPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/saved-jobs"
//                 element={
//                   <ProtectedRoute allowedRoles={['job_seeker']}>
//                     <SavedJobsPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/seeker/saved"
//                 element={
//                   <ProtectedRoute allowedRoles={['job_seeker']}>
//                     <SavedJobsPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/seeker/profile"
//                 element={
//                   <ProtectedRoute allowedRoles={['job_seeker']}>
//                     <UserProfilePage />
//                   </ProtectedRoute>
//                 }
//               />

//               {/* Employer Protected Routes */}
//               <Route
//                 path="/employer/dashboard"
//                 element={
//                   <ProtectedRoute allowedRoles={['employer']}>
//                     <EmployerDashboard />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/employer/post-job"
//                 element={
//                   <ProtectedRoute allowedRoles={['employer']}>
//                     <PostJobPage />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/employer/company"
//                 element={
//                   <ProtectedRoute allowedRoles={['employer']}>
//                     <CompanyProfilePage />
//                   </ProtectedRoute>
//                 }
//               />

//               {/* Admin Protected Routes */}
//               <Route
//                 path="/admin/dashboard"
//                 element={
//                   <ProtectedRoute allowedRoles={['admin']}>
//                     <AdminDashboard />
//                   </ProtectedRoute>
//                 }
//               />
//             </Routes>
//           </main>
//           <Footer />
//         </div>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;






import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import JobListingPage from './pages/JobListingPage';
import JobDetailsPage from './pages/JobDetailsPage';
import JobSearchPage from './pages/JobSearchPage';
import JobSeekerDashboard from './pages/JobSeekerDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PostJobPage from './pages/PostJobPage';
import MyApplicationsPage from './pages/MyApplicationsPage';
import SavedJobsPage from './pages/SavedJobsPage';
import UserProfilePage from './pages/UserProfilePage';
import CompanyProfilePage from './pages/CompanyProfilePage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <main className="flex-grow-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/admin" element={<LoginPage isAdminLogin={true} />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/jobs" element={<JobListingPage />} />
              <Route path="/jobs/:jobId" element={<JobDetailsPage />} />
              <Route path="/search" element={<JobSearchPage />} />
              <Route path="/advanced-search" element={<JobSearchPage />} />

              {/* Job Seeker Protected Routes */}
              <Route
                path="/seeker/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['job_seeker']}>
                    <JobSeekerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-applications"
                element={
                  <ProtectedRoute allowedRoles={['job_seeker']}>
                    <MyApplicationsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/seeker/applications"
                element={
                  <ProtectedRoute allowedRoles={['job_seeker']}>
                    <MyApplicationsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/saved-jobs"
                element={
                  <ProtectedRoute allowedRoles={['job_seeker']}>
                    <SavedJobsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/seeker/saved"
                element={
                  <ProtectedRoute allowedRoles={['job_seeker']}>
                    <SavedJobsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/seeker/profile"
                element={
                  <ProtectedRoute allowedRoles={['job_seeker']}>
                    <UserProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* Employer Protected Routes */}
              <Route
                path="/employer/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['employer']}>
                    <EmployerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/employer/post-job"
                element={
                  <ProtectedRoute allowedRoles={['employer']}>
                    <PostJobPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/employer/company"
                element={
                  <ProtectedRoute allowedRoles={['employer']}>
                    <CompanyProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* Admin Protected Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;