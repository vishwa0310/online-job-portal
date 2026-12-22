from typing import List
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from sqlalchemy.orm import Session, joinedload
from app.database import get_db
from app.models.models import User, JobSeekerProfile, SavedJob, Job, JobStatus
from app.schemas.schemas import (
    JobSeekerProfileResponse,
    JobSeekerProfileUpdate,
    SavedJobResponse,
    JobResponse,
)
from app.core.dependencies import get_current_job_seeker, get_current_user
from app.utils.file_handler import save_resume_pdf

router = APIRouter(prefix="/api/users", tags=["Job Seekers & Profiles"])


@router.get("/profile", response_model=JobSeekerProfileResponse)
def get_my_profile(
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    profile = (
        db.query(JobSeekerProfile)
        .options(joinedload(JobSeekerProfile.user))
        .filter(JobSeekerProfile.user_id == current_user.id)
        .first()
    )
    if not profile:
        profile = JobSeekerProfile(user_id=current_user.id)
        db.add(profile)
        db.commit()
        db.refresh(profile)
    return profile


@router.put("/profile", response_model=JobSeekerProfileResponse)
def update_my_profile(
    payload: JobSeekerProfileUpdate,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    profile = db.query(JobSeekerProfile).filter(JobSeekerProfile.user_id == current_user.id).first()
    if not profile:
        profile = JobSeekerProfile(user_id=current_user.id)
        db.add(profile)

    update_data = payload.model_dump(exclude_unset=True)
    if "full_name" in update_data and update_data["full_name"]:
        current_user.full_name = update_data.pop("full_name").strip()
    else:
        update_data.pop("full_name", None)

    for key, value in update_data.items():
        setattr(profile, key, value)

    db.commit()
    db.refresh(profile)
    return profile


@router.post("/upload-resume", response_model=JobSeekerProfileResponse)
async def upload_resume(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    resume_url, original_filename = await save_resume_pdf(file, current_user.id)

    profile = db.query(JobSeekerProfile).filter(JobSeekerProfile.user_id == current_user.id).first()
    if not profile:
        profile = JobSeekerProfile(user_id=current_user.id)
        db.add(profile)

    profile.resume_url = resume_url
    profile.resume_filename = original_filename
    db.commit()
    db.refresh(profile)
    return profile


# ---------------- SAVED JOBS ENDPOINTS ----------------
@router.get("/saved-jobs", response_model=List[SavedJobResponse])
def get_saved_jobs(
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    saved = (
        db.query(SavedJob)
        .options(joinedload(SavedJob.job).joinedload(Job.company))
        .filter(SavedJob.user_id == current_user.id)
        .order_by(SavedJob.saved_at.desc())
        .all()
    )
    return saved


@router.post("/saved-jobs/{job_id}", status_code=status.HTTP_201_CREATED)
def toggle_save_job(
    job_id: int,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")

    existing = (
        db.query(SavedJob)
        .filter(SavedJob.user_id == current_user.id, SavedJob.job_id == job_id)
        .first()
    )
    if existing:
        db.delete(existing)
        db.commit()
        return {"saved": False, "message": "Job removed from saved jobs"}

    new_saved = SavedJob(user_id=current_user.id, job_id=job_id)
    db.add(new_saved)
    db.commit()
    return {"saved": True, "message": "Job saved to favorites"}
