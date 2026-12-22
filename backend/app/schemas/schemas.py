from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, EmailStr, Field
from app.models.models import UserRole, JobType, JobStatus, ApplicationStatus


# ---------------- AUTH & USER SCHEMAS ----------------
class UserRegister(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=150)
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=100)
    role: UserRole = UserRole.JOB_SEEKER
    company_name: Optional[str] = None  # Used if role == employer


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: "UserResponse"


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    role: UserRole
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


# ---------------- JOB SEEKER PROFILE SCHEMAS ----------------
class JobSeekerProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    headline: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    experience_years: Optional[int] = Field(default=None, ge=0, le=60)
    skills: Optional[str] = None
    education: Optional[str] = None
    bio: Optional[str] = None
    portfolio_url: Optional[str] = None
    linkedin_url: Optional[str] = None


class JobSeekerProfileResponse(BaseModel):
    id: int
    user_id: int
    headline: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    experience_years: int = 0
    skills: Optional[str] = None
    education: Optional[str] = None
    bio: Optional[str] = None
    resume_url: Optional[str] = None
    resume_filename: Optional[str] = None
    portfolio_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    user: Optional[UserResponse] = None

    class Config:
        from_attributes = True


# ---------------- COMPANY & EMPLOYER SCHEMAS ----------------
class CompanyUpdate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=2, max_length=200)
    industry: Optional[str] = None
    website: Optional[str] = None
    location: Optional[str] = None
    company_size: Optional[str] = None
    founded_year: Optional[int] = None
    description: Optional[str] = None
    logo_url: Optional[str] = None
    designation: Optional[str] = None
    phone: Optional[str] = None


class CompanyResponse(BaseModel):
    id: int
    employer_id: int
    name: str
    industry: Optional[str] = None
    website: Optional[str] = None
    location: Optional[str] = None
    company_size: Optional[str] = None
    founded_year: Optional[int] = None
    description: Optional[str] = None
    logo_url: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class EmployerProfileResponse(BaseModel):
    id: int
    user_id: int
    designation: Optional[str] = None
    phone: Optional[str] = None
    is_verified: bool
    user: Optional[UserResponse] = None
    company: Optional[CompanyResponse] = None

    class Config:
        from_attributes = True


# ---------------- JOB SCHEMAS ----------------
class JobCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=200)
    category: str = Field(..., min_length=2, max_length=100)
    description: str = Field(..., min_length=10)
    requirements: Optional[str] = None
    skills_required: Optional[str] = None
    location: str = Field(..., min_length=2, max_length=150)
    job_type: JobType = JobType.FULL_TIME
    salary_min: Optional[float] = Field(default=None, ge=0)
    salary_max: Optional[float] = Field(default=None, ge=0)
    experience_min: int = Field(default=0, ge=0)
    experience_max: Optional[int] = Field(default=None, ge=0)
    vacancies: int = Field(default=1, ge=1)
    deadline: Optional[datetime] = None


class JobUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    requirements: Optional[str] = None
    skills_required: Optional[str] = None
    location: Optional[str] = None
    job_type: Optional[JobType] = None
    salary_min: Optional[float] = Field(default=None, ge=0)
    salary_max: Optional[float] = Field(default=None, ge=0)
    experience_min: Optional[int] = Field(default=None, ge=0)
    experience_max: Optional[int] = Field(default=None, ge=0)
    vacancies: Optional[int] = Field(default=None, ge=1)
    status: Optional[JobStatus] = None
    deadline: Optional[datetime] = None


class JobResponse(BaseModel):
    id: int
    company_id: int
    title: str
    category: str
    description: str
    requirements: Optional[str] = None
    skills_required: Optional[str] = None
    location: str
    job_type: JobType
    salary_min: Optional[float] = None
    salary_max: Optional[float] = None
    experience_min: int
    experience_max: Optional[int] = None
    vacancies: int
    status: JobStatus
    deadline: Optional[datetime] = None
    created_at: datetime
    company: Optional[CompanyResponse] = None
    applicants_count: Optional[int] = 0

    class Config:
        from_attributes = True


# ---------------- APPLICATION SCHEMAS ----------------
class ApplicationCreate(BaseModel):
    job_id: int
    cover_letter: Optional[str] = None
    resume_url: Optional[str] = None  # Falls back to profile resume if omitted


class ApplicationStatusUpdate(BaseModel):
    status: ApplicationStatus
    employer_notes: Optional[str] = None


class ApplicantDetail(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    headline: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    experience_years: int = 0
    skills: Optional[str] = None
    education: Optional[str] = None
    linkedin_url: Optional[str] = None
    portfolio_url: Optional[str] = None


class ApplicationResponse(BaseModel):
    id: int
    job_id: int
    applicant_id: int
    resume_url: str
    cover_letter: Optional[str] = None
    status: ApplicationStatus
    employer_notes: Optional[str] = None
    applied_at: datetime
    updated_at: datetime
    job: Optional[JobResponse] = None
    applicant_info: Optional[ApplicantDetail] = None

    class Config:
        from_attributes = True


# ---------------- SAVED JOB SCHEMAS ----------------
class SavedJobResponse(BaseModel):
    id: int
    user_id: int
    job_id: int
    saved_at: datetime
    job: Optional[JobResponse] = None

    class Config:
        from_attributes = True


# ---------------- ADMIN STATS SCHEMAS ----------------
class AdminStatsResponse(BaseModel):
    total_users: int
    total_job_seekers: int
    total_employers: int
    total_jobs: int
    approved_jobs: int
    pending_jobs: int
    rejected_jobs: int
    total_applications: int
    applied_count: int
    shortlisted_count: int
    accepted_count: int
    rejected_applications_count: int


TokenResponse.model_rebuild()
