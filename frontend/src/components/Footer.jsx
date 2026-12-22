

// import React from "react";
// import { Link } from "react-router-dom";

// export default function Footer() {
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer className="bg-dark text-light border-top border-secondary border-opacity-25 py-4 mt-auto">
//       <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 fs-6">
//         <div className="text-light">
//           © {new Date().getFullYear()}{" "}
//           <span className="text-white fw-bold">HireSphere</span>{" "}
//           <span className="text-primary fw-bold">Vishwa M</span>
//         </div>

//         <div className="d-flex align-items-center gap-4">
//           <Link
//             to="/"
//             onClick={scrollToTop}
//             className="text-light text-decoration-none"
//           >
//             Home
//           </Link>
//           <Link
//             to="/jobs"
//             onClick={scrollToTop}
//             className="text-light text-decoration-none"
//           >
//             Browse Jobs
//           </Link>
//           <Link
//             to="/search"
//             onClick={scrollToTop}
//             className="text-light text-decoration-none"
//           >
//             Search Jobs
//           </Link>
//           <Link
//             to="/login"
//             onClick={scrollToTop}
//             className="text-light text-decoration-none"
//           >
//             Sign In
//           </Link>
//         </div>
//       </div>
//     </footer>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-dark text-light border-top border-secondary border-opacity-25 py-4 mt-auto">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 fs-6">
        <div className="text-light">
          © {new Date().getFullYear()}{" "}
          <span className="text-white fw-bold">HireSphere</span>
          <span className="mx-2 text-secondary">|</span>
          <span className="text-light opacity-75">Developed by </span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="text-info fw-semibold text-decoration-none"
            title="Full-Stack Developer"
          >
            Vishwa M
          </a>
        </div>

        <div className="d-flex align-items-center gap-4">
          <Link
            to="/"
            onClick={scrollToTop}
            className="text-light text-decoration-none"
          >
            Home
          </Link>
          <Link
            to="/jobs"
            onClick={scrollToTop}
            className="text-light text-decoration-none"
          >
            Browse Jobs
          </Link>
          <Link
            to="/search"
            onClick={scrollToTop}
            className="text-light text-decoration-none"
          >
            Search Jobs
          </Link>
          <Link
            to="/login"
            onClick={scrollToTop}
            className="text-light text-decoration-none"
          >
            Sign In
          </Link>
        </div>
      </div>
    </footer>
  );
}