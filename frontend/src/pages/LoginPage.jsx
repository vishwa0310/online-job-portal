

// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const ROLE_TABS = [
//   {
//     key: "job_seeker",
//     label: "Job Seeker",
//     demoEmail: "vishwa.seeker@gmail.com",
//     demoPass: "Test@123",
//   },
//   {
//     key: "employer",
//     label: "Employer",
//     demoEmail: "employer@gmail.com",
//     demoPass: "Employer@123",
//   },
//   {
//     key: "admin",
//     label: "Admin",
//     demoEmail: "admin@gmail.com",
//     demoPass: "Admin@123",
//   },
// ];

// export default function LoginPage() {
//   const [selectedRole, setSelectedRole] = useState("job_seeker");
//   const [email, setEmail] = useState(ROLE_TABS[0].demoEmail);
//   const [password, setPassword] = useState(ROLE_TABS[0].demoPass);
//   const [showPassword, setShowPassword] = useState(true);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleRoleSelect = (tab) => {
//     setSelectedRole(tab.key);
//     setEmail(tab.demoEmail);
//     setPassword(tab.demoPass);
//     setShowPassword(true);
//     setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     try {
//       const userData = await login(email, password);
//       const role = userData?.role || selectedRole;

//       if (role === "admin") {
//         navigate("/admin/dashboard");
//       } else if (role === "employer") {
//         navigate("/employer/dashboard");
//       } else {
//         navigate("/seeker/dashboard");
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.detail || "Invalid email or password. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const activeTab = ROLE_TABS.find((t) => t.key === selectedRole);

//   return (
//     <div
//       className="container py-5 d-flex justify-content-center align-items-center"
//       style={{ minHeight: "80vh" }}
//     >
//       <div
//         className="card border-0 shadow-lg rounded-4 p-4 p-md-5"
//         style={{ maxWidth: "460px", width: "100%" }}
//       >
//         <div className="text-center mb-4">
//           <div
//             className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary bg-opacity-10 text-primary mb-3"
//             style={{ width: "48px", height: "48px" }}
//           >
//             <svg
//               width="24"
//               height="24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"
//               />
//             </svg>
//           </div>
//           <h3 className="fw-bold text-dark mb-1">Welcome Back</h3>
//           <p className="text-muted small mb-0">
//             Select your role to sign in to your HireSphere portal
//           </p>
//         </div>

//         {/* Role Selector Tabs: Job Seeker | Employer | Admin */}
//         <div
//           className="btn-group w-100 mb-4 p-1 bg-light rounded-3 border"
//           role="group"
//         >
//           {ROLE_TABS.map((tab) => {
//             const isActive = selectedRole === tab.key;
//             return (
//               <button
//                 key={tab.key}
//                 type="button"
//                 onClick={() => handleRoleSelect(tab)}
//                 className={`btn btn-sm fw-semibold rounded-2 ${
//                   isActive
//                     ? "btn-primary text-white shadow-sm"
//                     : "btn-light text-secondary border-0"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>

//         {error && (
//           <div className="alert alert-danger py-2 small" role="alert">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label fw-medium text-dark mb-1 small">
//               Email Address
//             </label>
//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="name@example.com"
//               className="form-control form-control-lg fs-6"
//             />
//           </div>

//           <div className="mb-4">
//             <div className="d-flex justify-content-between align-items-center mb-1">
//               <label className="form-label fw-medium text-dark mb-0 small">
//                 Password
//               </label>
//               <button
//                 type="button"
//                 onClick={() => setShowPassword((prev) => !prev)}
//                 className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
//               >
//                 {showPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//             <input
//               type={showPassword ? "text" : "password"}
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter password"
//               className="form-control form-control-lg fs-6"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="btn btn-primary w-100 py-2 fw-semibold shadow-sm"
//           >
//             {loading ? "Signing In..." : `Sign In as ${activeTab?.label}`}
//           </button>
//         </form>

//         <p className="text-center text-muted small mt-4 mb-0">
//           Don't have an account?{" "}
//           <Link
//             to="/register"
//             className="text-primary fw-semibold text-decoration-none"
//           >
//             Create Account
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }





// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const EMPLOYER_ACCOUNTS = [
//   {
//     company: "TechCorp Global",
//     recruiter: "Sarah Jenkins",
//     email: "employer@gmail.com",
//     pass: "Employer@123",
//   },
//   {
//     company: "Finnovate Labs",
//     recruiter: "David Chen",
//     email: "hr@gmail.com",
//     pass: "Employer@123",
//   },
//   {
//     company: "Yuva Sakthi Academy",
//     recruiter: "Yuva",
//     email: "yava22@gmail.com",
//     pass: "Employer@123",
//   },
// ];

// const ROLE_TABS = [
//   {
//     key: "job_seeker",
//     label: "Job Seeker",
//     demoEmail: "vishwa.seeker@gmail.com",
//     demoPass: "Test@123",
//   },
//   {
//     key: "employer",
//     label: "Employer",
//     demoEmail: EMPLOYER_ACCOUNTS[0].email,
//     demoPass: EMPLOYER_ACCOUNTS[0].pass,
//   },
//   {
//     key: "admin",
//     label: "Admin",
//     demoEmail: "admin@gmail.com",
//     demoPass: "Admin@123",
//   },
// ];

// export default function LoginPage() {
//   const [selectedRole, setSelectedRole] = useState("job_seeker");
//   const [email, setEmail] = useState(ROLE_TABS[0].demoEmail);
//   const [password, setPassword] = useState(ROLE_TABS[0].demoPass);
//   const [showPassword, setShowPassword] = useState(true);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleRoleSelect = (tab) => {
//     setSelectedRole(tab.key);
//     setEmail(tab.demoEmail);
//     setPassword(tab.demoPass);
//     setShowPassword(true);
//     setError("");
//   };

//   const handleCompanySelect = (acc) => {
//     setEmail(acc.email);
//     setPassword(acc.pass);
//     setShowPassword(true);
//     setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     try {
//       const userData = await login(email, password);
//       const role = userData?.role || selectedRole;

//       if (role === "admin") {
//         navigate("/admin/dashboard");
//       } else if (role === "employer") {
//         navigate("/employer/dashboard");
//       } else {
//         navigate("/seeker/dashboard");
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.detail || "Invalid email or password. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const activeTab = ROLE_TABS.find((t) => t.key === selectedRole);

//   return (
//     <div
//       className="container py-5 d-flex justify-content-center align-items-center"
//       style={{ minHeight: "80vh" }}
//     >
//       <div
//         className="card border-0 shadow-lg rounded-4 p-4 p-md-5"
//         style={{ maxWidth: "460px", width: "100%" }}
//       >
//         <div className="text-center mb-4">
//           <div
//             className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary bg-opacity-10 text-primary mb-3"
//             style={{ width: "48px", height: "48px" }}
//           >
//             <svg
//               width="24"
//               height="24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"
//               />
//             </svg>
//           </div>
//           <h3 className="fw-bold text-dark mb-1">Welcome Back</h3>
//           <p className="text-muted small mb-0">
//             Select your role to sign in to your HireSphere portal
//           </p>
//         </div>

//         {/* Role Selector Tabs: Job Seeker | Employer | Admin */}
//         <div
//           className="btn-group w-100 mb-3 p-1 bg-light rounded-3 border"
//           role="group"
//         >
//           {ROLE_TABS.map((tab) => {
//             const isActive = selectedRole === tab.key;
//             return (
//               <button
//                 key={tab.key}
//                 type="button"
//                 onClick={() => handleRoleSelect(tab)}
//                 className={`btn btn-sm fw-semibold rounded-2 ${
//                   isActive
//                     ? "btn-primary text-white shadow-sm"
//                     : "btn-light text-secondary border-0"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>

//         {/* 3 Companies Quick Switcher (Visible when Employer tab is active) */}
//         {selectedRole === "employer" && (
//           <div className="mb-3 p-2 bg-light rounded-3 border">
//             <div className="text-muted fw-semibold mb-2" style={{ fontSize: "12px" }}>
//               Select Company Account (3 Companies):
//             </div>
//             <div className="d-flex flex-wrap gap-2">
//               {EMPLOYER_ACCOUNTS.map((acc) => {
//                 const isSelected = email === acc.email;
//                 return (
//                   <button
//                     key={acc.email}
//                     type="button"
//                     onClick={() => handleCompanySelect(acc)}
//                     className={`btn btn-sm rounded-pill fw-medium ${
//                       isSelected
//                         ? "btn-primary text-white"
//                         : "btn-outline-secondary bg-white text-dark"
//                     }`}
//                     style={{ fontSize: "12px" }}
//                     title={`Recruiter: ${acc.recruiter}`}
//                   >
//                     {acc.company}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         )}

//         {error && (
//           <div className="alert alert-danger py-2 small" role="alert">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label fw-medium text-dark mb-1 small">
//               Email Address
//             </label>
//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="name@example.com"
//               className="form-control form-control-lg fs-6"
//             />
//           </div>

//           <div className="mb-4">
//             <div className="d-flex justify-content-between align-items-center mb-1">
//               <label className="form-label fw-medium text-dark mb-0 small">
//                 Password
//               </label>
//               <button
//                 type="button"
//                 onClick={() => setShowPassword((prev) => !prev)}
//                 className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
//               >
//                 {showPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//             <input
//               type={showPassword ? "text" : "password"}
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter password"
//               className="form-control form-control-lg fs-6"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="btn btn-primary w-100 py-2 fw-semibold shadow-sm"
//           >
//             {loading ? "Signing In..." : `Sign In as ${activeTab?.label}`}
//           </button>
//         </form>

//         <p className="text-center text-muted small mt-4 mb-0">
//           Don't have an account?{" "}
//           <Link
//             to="/register"
//             className="text-primary fw-semibold text-decoration-none"
//           >
//             Create Account
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }






// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const ROLE_TABS = [
//   {
//     key: "job_seeker",
//     label: "Job Seeker",
//   },
//   {
//     key: "employer",
//     label: "Employer",
//   },
// ];

// export default function LoginPage() {
//   const [selectedRole, setSelectedRole] = useState("job_seeker");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleRoleSelect = (tab) => {
//     setSelectedRole(tab.key);
//     setEmail("");
//     setPassword("");
//     setShowPassword(false);
//     setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     try {
//       const userData = await login(email, password);
//       const role = userData?.role || selectedRole;

//       if (role === "admin") {
//         navigate("/admin/dashboard");
//       } else if (role === "employer") {
//         navigate("/employer/dashboard");
//       } else {
//         navigate("/seeker/dashboard");
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.detail || "Invalid email or password. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const activeTab = ROLE_TABS.find((t) => t.key === selectedRole);

//   return (
//     <div
//       className="container py-5 d-flex justify-content-center align-items-center"
//       style={{ minHeight: "80vh" }}
//     >
//       <div
//         className="card border-0 shadow-lg rounded-4 p-4 p-md-5"
//         style={{ maxWidth: "460px", width: "100%" }}
//       >
//         <div className="text-center mb-4">
//           <div
//             className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary bg-opacity-10 text-primary mb-3"
//             style={{ width: "48px", height: "48px" }}
//           >
//             <svg
//               width="24"
//               height="24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"
//               />
//             </svg>
//           </div>
//           <h3 className="fw-bold text-dark mb-1">Welcome Back</h3>
//           <p className="text-muted small mb-0">
//             Select your role to sign in to your HireSphere portal
//           </p>
//         </div>

//         {/* Role Selector Tabs: Job Seeker | Employer */}
//         <div
//           className="btn-group w-100 mb-4 p-1 bg-light rounded-3 border"
//           role="group"
//         >
//           {ROLE_TABS.map((tab) => {
//             const isActive = selectedRole === tab.key;
//             return (
//               <button
//                 key={tab.key}
//                 type="button"
//                 onClick={() => handleRoleSelect(tab)}
//                 className={`btn btn-sm fw-semibold rounded-2 ${
//                   isActive
//                     ? "btn-primary text-white shadow-sm"
//                     : "btn-light text-secondary border-0"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>

//         {error && (
//           <div className="alert alert-danger py-2 small" role="alert">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} autoComplete="off">
//           <div className="mb-3">
//             <label className="form-label fw-medium text-dark mb-1 small">
//               Email Address
//             </label>
//             <input
//               type="email"
//               required
//               autoComplete="off"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder={
//                 selectedRole === "employer"
//                   ? "Enter company email"
//                   : "Enter your email"
//               }
//               className="form-control form-control-lg fs-6"
//             />
//           </div>

//           <div className="mb-4">
//             <div className="d-flex justify-content-between align-items-center mb-1">
//               <label className="form-label fw-medium text-dark mb-0 small">
//                 Password
//               </label>
//               <button
//                 type="button"
//                 onClick={() => setShowPassword((prev) => !prev)}
//                 className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
//               >
//                 {showPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//             <input
//               type={showPassword ? "text" : "password"}
//               required
//               autoComplete="new-password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter password"
//               className="form-control form-control-lg fs-6"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="btn btn-primary w-100 py-2 fw-semibold shadow-sm"
//           >
//             {loading ? "Signing In..." : `Sign In as ${activeTab?.label}`}
//           </button>
//         </form>

//         <p className="text-center text-muted small mt-4 mb-0">
//           Don't have an account?{" "}
//           <Link
//             to="/register"
//             className="text-primary fw-semibold text-decoration-none"
//           >
//             Create Account
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ROLE_TABS = [
  {
    key: "job_seeker",
    label: "Job Seeker",
  },
  {
    key: "employer",
    label: "Employer",
  },
];

export default function LoginPage({ isAdminLogin = false }) {
  const [selectedRole, setSelectedRole] = useState(
    isAdminLogin ? "admin" : "job_seeker"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setSelectedRole(isAdminLogin ? "admin" : "job_seeker");
    setEmail("");
    setPassword("");
    setShowPassword(false);
    setError("");
  }, [isAdminLogin]);

  const handleRoleSelect = (tab) => {
    setSelectedRole(tab.key);
    setEmail("");
    setPassword("");
    setShowPassword(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const userData = await login(email, password);
      const role = userData?.role || selectedRole;

      if (role === "admin") {
        navigate("/admin/dashboard");
      } else if (role === "employer") {
        navigate("/employer/dashboard");
      } else {
        navigate("/seeker/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.detail || "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const activeTab = ROLE_TABS.find((t) => t.key === selectedRole);

  return (
    <div
      className="container py-5 d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div
        className="card border-0 shadow-lg rounded-4 p-4 p-md-5"
        style={{ maxWidth: "460px", width: "100%" }}
      >
        <div className="text-center mb-4">
          <div
            className={`d-inline-flex align-items-center justify-content-center rounded-3 mb-3 ${
              isAdminLogin
                ? "bg-dark text-white"
                : "bg-primary bg-opacity-10 text-primary"
            }`}
            style={{ width: "48px", height: "48px" }}
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"
              />
            </svg>
          </div>
          <h3 className="fw-bold text-dark mb-1">
            {isAdminLogin ? "Admin Portal" : "Welcome Back"}
          </h3>
          <p className="text-muted small mb-0">
            {isAdminLogin
              ? "Sign in with your administrator credentials"
              : "Select your role to sign in to your HireSphere portal"}
          </p>
        </div>

        {/* Role Selector Tabs: Hidden on /admin, shown on /login */}
        {!isAdminLogin && (
          <div
            className="btn-group w-100 mb-4 p-1 bg-light rounded-3 border"
            role="group"
          >
            {ROLE_TABS.map((tab) => {
              const isActive = selectedRole === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleRoleSelect(tab)}
                  className={`btn btn-sm fw-semibold rounded-2 ${
                    isActive
                      ? "btn-primary text-white shadow-sm"
                      : "btn-light text-secondary border-0"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {error && (
          <div className="alert alert-danger py-2 small" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="mb-3">
            <label className="form-label fw-medium text-dark mb-1 small">
              {isAdminLogin ? "Admin Email Address" : "Email Address"}
            </label>
            <input
              type="email"
              required
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                isAdminLogin
                  ? "Enter admin email"
                  : selectedRole === "employer"
                  ? "Enter company email"
                  : "Enter your email"
              }
              className="form-control form-control-lg fs-6"
            />
          </div>

          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="form-label fw-medium text-dark mb-0 small">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="form-control form-control-lg fs-6"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`btn w-100 py-2 fw-semibold shadow-sm ${
              isAdminLogin ? "btn-dark" : "btn-primary"
            }`}
          >
            {loading
              ? "Signing In..."
              : isAdminLogin
              ? "Sign In as Admin"
              : `Sign In as ${activeTab?.label}`}
          </button>
        </form>

        {!isAdminLogin && (
          <p className="text-center text-muted small mt-4 mb-0">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-primary fw-semibold text-decoration-none"
            >
              Create Account
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}