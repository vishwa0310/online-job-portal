import os
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session, joinedload
from app.database import get_db
from app.models.models import (
    User, Job, JobStatus, JobApplication, ApplicationStatus,
    JobSeekerProfile, EmployerProfile
)
from app.schemas.schemas import (
    ApplicationCreate,
    ApplicationStatusUpdate,
    ApplicationResponse,
    ApplicantDetail,
)
from app.core.dependencies import get_current_job_seeker, get_current_employer
from app.core.config import settings

router = APIRouter(prefix="/api/applications", tags=["Job Applications"])


def _enrich_application(app_obj: JobApplication) -> ApplicationResponse:
    res = ApplicationResponse.model_validate(app_obj)
    if app_obj.applicant:
        profile = app_obj.applicant.job_seeker_profile
        res.applicant_info = ApplicantDetail(
            id=app_obj.applicant.id,
            full_name=app_obj.applicant.full_name,
            email=app_obj.applicant.email,
            headline=profile.headline if profile else None,
            phone=profile.phone if profile else None,
            location=profile.location if profile else None,
            experience_years=profile.experience_years if profile else 0,
            skills=profile.skills if profile else None,
            education=profile.education if profile else None,
            linkedin_url=profile.linkedin_url if profile else None,
            portfolio_url=profile.portfolio_url if profile else None,
        )
    return res


@router.post("", response_model=ApplicationResponse, status_code=status.HTTP_201_CREATED)
def apply_for_job(
    payload: ApplicationCreate,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    job = db.query(Job).filter(Job.id == payload.job_id).first()
    if not job or job.status != JobStatus.APPROVED:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found or no longer accepting applications"
        )

    existing = (
        db.query(JobApplication)
        .filter(
            JobApplication.job_id == payload.job_id,
            JobApplication.applicant_id == current_user.id
        )
        .first()
    )
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You have already applied for this job"
        )

    profile = db.query(JobSeekerProfile).filter(JobSeekerProfile.user_id == current_user.id).first()
    resume_to_use = payload.resume_url or (profile.resume_url if profile else None)

    if not resume_to_use:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please upload a PDF resume in your profile before applying."
        )

    application = JobApplication(
        job_id=payload.job_id,
        applicant_id=current_user.id,
        resume_url=resume_to_use,
        cover_letter=payload.cover_letter,
        status=ApplicationStatus.APPLIED
    )
    db.add(application)
    db.commit()
    db.refresh(application)
    return _enrich_application(application)


@router.get("/my-applications", response_model=List[ApplicationResponse])
def get_my_applications(
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    apps = (
        db.query(JobApplication)
        .options(
            joinedload(JobApplication.job).joinedload(Job.company),
            joinedload(JobApplication.applicant).joinedload(User.job_seeker_profile)
        )
        .filter(JobApplication.applicant_id == current_user.id)
        .order_by(JobApplication.applied_at.desc())
        .all()
    )
    return [_enrich_application(a) for a in apps]


@router.get("/job/{job_id}", response_model=List[ApplicationResponse])
def get_job_applicants(
    job_id: int,
    current_user: User = Depends(get_current_employer),
    db: Session = Depends(get_db)
):
    employer = db.query(EmployerProfile).filter(EmployerProfile.user_id == current_user.id).first()
    job = db.query(Job).filter(Job.id == job_id).first()

    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")

    if not employer or not employer.company or job.company_id != employer.company.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to view applicants for this job"
        )

    apps = (
        db.query(JobApplication)
        .options(
            joinedload(JobApplication.applicant).joinedload(User.job_seeker_profile),
            joinedload(JobApplication.job)
        )
        .filter(JobApplication.job_id == job_id)
        .order_by(JobApplication.applied_at.desc())
        .all()
    )
    return [_enrich_application(a) for a in apps]


@router.put("/{application_id}/status", response_model=ApplicationResponse)
def update_application_status(
    application_id: int,
    payload: ApplicationStatusUpdate,
    current_user: User = Depends(get_current_employer),
    db: Session = Depends(get_db)
):
    employer = db.query(EmployerProfile).filter(EmployerProfile.user_id == current_user.id).first()
    application = (
        db.query(JobApplication)
        .options(
            joinedload(JobApplication.job),
            joinedload(JobApplication.applicant).joinedload(User.job_seeker_profile)
        )
        .filter(JobApplication.id == application_id)
        .first()
    )

    if not application:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Application not found")

    if not employer or not employer.company or application.job.company_id != employer.company.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to update this application"
        )

    application.status = payload.status
    if payload.employer_notes is not None:
        application.employer_notes = payload.employer_notes

    db.commit()
    db.refresh(application)
    return _enrich_application(application)


@router.get("/{application_id}/download-resume")
def download_applicant_resume(
    application_id: int,
    current_user: User = Depends(get_current_employer),
    db: Session = Depends(get_db)
):
    employer = db.query(EmployerProfile).filter(EmployerProfile.user_id == current_user.id).first()
    application = (
        db.query(JobApplication)
        .options(joinedload(JobApplication.job), joinedload(JobApplication.applicant))
        .filter(JobApplication.id == application_id)
        .first()
    )
    if not application:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Application not found")

    if not employer or not employer.company or application.job.company_id != employer.company.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")

    # Convert /uploads/resumes/file.pdf to local path
    rel_path = application.resume_url.lstrip("/")
    if not os.path.exists(rel_path):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resume file not found on server")

    safe_name = f"{application.applicant.full_name.replace(' ', '_')}_Resume.pdf"
    return FileResponse(path=rel_path, media_type="application/pdf", filename=safe_name)
