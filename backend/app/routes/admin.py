from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from app.database import get_db
from app.models.models import (
    User, UserRole, Job, JobStatus, JobApplication, ApplicationStatus
)
from app.schemas.schemas import (
    AdminStatsResponse,
    UserResponse,
    JobResponse,
    ApplicationResponse,
)
from app.core.dependencies import get_current_admin
from app.routes.applications import _enrich_application

router = APIRouter(prefix="/api/admin", tags=["Admin Management"])


@router.get("/stats", response_model=AdminStatsResponse)
def get_admin_statistics(
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    total_users = db.query(User).count()
    total_job_seekers = db.query(User).filter(User.role == UserRole.JOB_SEEKER).count()
    total_employers = db.query(User).filter(User.role == UserRole.EMPLOYER).count()

    total_jobs = db.query(Job).count()
    approved_jobs = db.query(Job).filter(Job.status == JobStatus.APPROVED).count()
    pending_jobs = db.query(Job).filter(Job.status == JobStatus.PENDING).count()
    rejected_jobs = db.query(Job).filter(Job.status == JobStatus.REJECTED).count()

    total_applications = db.query(JobApplication).count()
    applied_count = db.query(JobApplication).filter(JobApplication.status == ApplicationStatus.APPLIED).count()
    shortlisted_count = db.query(JobApplication).filter(JobApplication.status == ApplicationStatus.SHORTLISTED).count()
    accepted_count = db.query(JobApplication).filter(JobApplication.status == ApplicationStatus.ACCEPTED).count()
    rejected_applications_count = db.query(JobApplication).filter(JobApplication.status == ApplicationStatus.REJECTED).count()

    return AdminStatsResponse(
        total_users=total_users,
        total_job_seekers=total_job_seekers,
        total_employers=total_employers,
        total_jobs=total_jobs,
        approved_jobs=approved_jobs,
        pending_jobs=pending_jobs,
        rejected_jobs=rejected_jobs,
        total_applications=total_applications,
        applied_count=applied_count,
        shortlisted_count=shortlisted_count,
        accepted_count=accepted_count,
        rejected_applications_count=rejected_applications_count,
    )


@router.get("/users", response_model=List[UserResponse])
def list_all_users(
    role: str = None,
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    query = db.query(User)
    if role:
        query = query.filter(User.role == role)
    return query.order_by(User.created_at.desc()).all()


@router.put("/users/{user_id}/toggle-status", response_model=UserResponse)
def toggle_user_active_status(
    user_id: int,
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    if user.id == current_admin.id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot deactivate your own admin account")

    user.is_active = not user.is_active
    db.commit()
    db.refresh(user)
    return user


@router.delete("/users/{user_id}")
def delete_user(
    user_id: int,
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    if user.id == current_admin.id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot delete your own admin account")

    db.delete(user)
    db.commit()
    return {"message": "User deleted successfully"}


@router.get("/jobs", response_model=List[JobResponse])
def list_all_jobs_admin(
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    jobs = (
        db.query(Job)
        .options(joinedload(Job.company), joinedload(Job.applications))
        .order_by(Job.created_at.desc())
        .all()
    )
    results = []
    for job in jobs:
        item = JobResponse.model_validate(job)
        item.applicants_count = len(job.applications)
        results.append(item)
    return results


@router.put("/jobs/{job_id}/status", response_model=JobResponse)
def update_job_status_admin(
    job_id: int,
    new_status: JobStatus,
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    job = db.query(Job).options(joinedload(Job.company)).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")

    job.status = new_status
    db.commit()
    db.refresh(job)
    return job


@router.delete("/jobs/{job_id}")
def delete_job_admin(
    job_id: int,
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")
    db.delete(job)
    db.commit()
    return {"message": "Job post removed by administrator"}


@router.get("/applications", response_model=List[ApplicationResponse])
def list_all_applications_admin(
    current_admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    apps = (
        db.query(JobApplication)
        .options(
            joinedload(JobApplication.job).joinedload(Job.company),
            joinedload(JobApplication.applicant).joinedload(User.job_seeker_profile)
        )
        .order_by(JobApplication.applied_at.desc())
        .all()
    )
    return [_enrich_application(a) for a in apps]
