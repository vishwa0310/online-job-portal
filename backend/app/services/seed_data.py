from sqlalchemy.orm import Session
from app.models.models import (
    User, UserRole, JobSeekerProfile, EmployerProfile,
    Company, Job, JobType, JobStatus
)
from app.core.security import get_password_hash


def seed_initial_data(db: Session):
    """Seeds default Admin, Sample Employer, Sample Job Seeker, and initial approved jobs if DB is empty."""
    existing_admin = db.query(User).filter(User.email == "admin@gmail.com").first()
    if existing_admin:
        return

    # 1. Create Admin
    admin = User(
        full_name="System Administrator",
        email="admin@gmail.com",
        hashed_password=get_password_hash("Admin@123"),
        role=UserRole.ADMIN,
        is_active=True
    )
    db.add(admin)

    # 2. Create Sample Employer
    employer_user = User(
        full_name="Sarah Jenkins",
        email="employer@gmail.com",
        hashed_password=get_password_hash("Employer@123"),
        role=UserRole.EMPLOYER,
        is_active=True
    )
    db.add(employer_user)
    db.flush()

    employer_profile = EmployerProfile(
        user_id=employer_user.id,
        designation="VP of Talent Acquisition",
        phone="+1 (555) 234-5678",
        is_verified=True
    )
    db.add(employer_profile)
    db.flush()

    company = Company(
        employer_id=employer_profile.id,
        name="TechCorp Global Solutions",
        industry="Information Technology & Cloud",
        website="https://techcorp-example.com",
        location="San Francisco, CA",
        company_size="500-1000 Employees",
        founded_year=2016,
        description="TechCorp Global Solutions builds scalable cloud infrastructure, AI developer tools, and enterprise SaaS platforms used by Fortune 500 companies worldwide."
    )
    db.add(company)
    db.flush()

    # 3. Create Second Sample Employer
    employer_user2 = User(
        full_name="David Chen",
        email="hr@finnovate.io",
        hashed_password=get_password_hash("Employer@123"),
        role=UserRole.EMPLOYER,
        is_active=True
    )
    db.add(employer_user2)
    db.flush()

    employer_profile2 = EmployerProfile(
        user_id=employer_user2.id,
        designation="Head of People",
        phone="+1 (555) 987-6543",
        is_verified=True
    )
    db.add(employer_profile2)
    db.flush()

    company2 = Company(
        employer_id=employer_profile2.id,
        name="Finnovate Labs",
        industry="FinTech & Digital Banking",
        website="https://finnovate-example.io",
        location="New York, NY",
        company_size="200-500 Employees",
        founded_year=2019,
        description="Finnovate Labs is revolutionizing real-time cross-border payments and modern wealth management APIs."
    )
    db.add(company2)
    db.flush()

    # 4. Create Sample Job Seeker
    seeker_user = User(
        full_name="Alex Rivera",
        email="seeker@gmail.com",
        hashed_password=get_password_hash("Seeker@123"),
        role=UserRole.JOB_SEEKER,
        is_active=True
    )
    db.add(seeker_user)
    db.flush()

    seeker_profile = JobSeekerProfile(
        user_id=seeker_user.id,
        headline="Full Stack Python & React Developer",
        phone="+1 (555) 345-6789",
        location="Austin, TX",
        experience_years=3,
        skills="Python, FastAPI, React, MySQL, JavaScript, Docker, Bootstrap",
        education="B.S. in Computer Science - University of Texas",
        bio="Passionate full stack engineer experienced in building high-throughput REST APIs and responsive web applications."
    )
    db.add(seeker_profile)

    # 5. Create Sample Jobs
    sample_jobs = [
        Job(
            company_id=company.id,
            title="Senior Python FastAPI Backend Engineer",
            category="Software Development",
            description="We are looking for a Senior Backend Engineer to design and scale our core microservices built with Python, FastAPI, SQLAlchemy, and MySQL.",
            requirements="- 4+ years of production Python experience\n- Deep knowledge of FastAPI, RESTful APIs, and asynchronous programming\n- Strong SQL optimization skills in MySQL/PostgreSQL\n- Experience with Docker and CI/CD pipelines",
            skills_required="Python, FastAPI, MySQL, SQLAlchemy, Docker, REST API",
            location="San Francisco, CA",
            job_type=JobType.FULL_TIME,
            salary_min=135000,
            salary_max=165000,
            experience_min=4,
            experience_max=8,
            vacancies=2,
            status=JobStatus.APPROVED
        ),
        Job(
            company_id=company.id,
            title="Frontend React.js Developer",
            category="Web Development",
            description="Join our product engineering team to craft modern, accessible, and responsive web interfaces using React, Bootstrap 5, and modern JavaScript.",
            requirements="- 2+ years building SPAs with React.js\n- Proficiency in HTML5, CSS3, Bootstrap 5, and Axios\n- Understanding of state management and JWT authentication flows",
            skills_required="React, JavaScript, Bootstrap 5, HTML5, CSS3, Axios",
            location="Remote",
            job_type=JobType.REMOTE,
            salary_min=105000,
            salary_max=130000,
            experience_min=2,
            experience_max=5,
            vacancies=3,
            status=JobStatus.APPROVED
        ),
        Job(
            company_id=company2.id,
            title="Full Stack Software Developer (Python + React)",
            category="Software Development",
            description="Build end-to-end financial analytics dashboards and high-reliability payment workflows at Finnovate Labs.",
            requirements="- 3+ years full stack development experience\n- Solid command of Python (FastAPI/Django) and React\n- Experience with relational databases and secure authentication",
            skills_required="Python, React, FastAPI, MySQL, Git, REST API",
            location="New York, NY",
            job_type=JobType.FULL_TIME,
            salary_min=125000,
            salary_max=155000,
            experience_min=3,
            experience_max=6,
            vacancies=2,
            status=JobStatus.APPROVED
        ),
        Job(
            company_id=company2.id,
            title="Product UI/UX Designer",
            category="Design & Creative",
            description="Shape intuitive user journeys across web and mobile banking products in close collaboration with engineering and product teams.",
            requirements="- Strong portfolio demonstrating web application design\n- Proficiency in Figma, design systems, and responsive grid layouts",
            skills_required="Figma, UI/UX, Wireframing, Prototyping, Design Systems",
            location="New York, NY",
            job_type=JobType.FULL_TIME,
            salary_min=95000,
            salary_max=120000,
            experience_min=2,
            experience_max=5,
            vacancies=1,
            status=JobStatus.APPROVED
        ),
        Job(
            company_id=company.id,
            title="Data & Cloud DevOps Engineer",
            category="Cloud & DevOps",
            description="Automate infrastructure deployments, manage Kubernetes clusters, and optimize database reliability.",
            requirements="- Experience with AWS/GCP, Terraform, Docker, and Linux administration\n- Scripting proficiency in Python or Bash",
            skills_required="AWS, Docker, Kubernetes, Python, Linux, CI/CD",
            location="Seattle, WA",
            job_type=JobType.CONTRACT,
            salary_min=130000,
            salary_max=160000,
            experience_min=3,
            experience_max=7,
            vacancies=1,
            status=JobStatus.APPROVED
        ),
        Job(
            company_id=company2.id,
            title="Junior Software Engineering Intern",
            category="Software Development",
            description="A 6-month paid internship working alongside senior engineers on real customer-facing FinTech APIs.",
            requirements="- Currently pursuing or recently completed a degree in Computer Science\n- Basic familiarity with Python, SQL, and Git",
            skills_required="Python, SQL, JavaScript, Git",
            location="Remote",
            job_type=JobType.INTERNSHIP,
            salary_min=45000,
            salary_max=60000,
            experience_min=0,
            experience_max=1,
            vacancies=4,
            status=JobStatus.PENDING
        ),
    ]
    db.add_all(sample_jobs)
    db.commit()
