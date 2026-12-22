from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import or_
from app.database import get_db
from app.models.models import User, EmployerProfile, Job, JobStatus, JobType
from app.schemas.schemas import JobCreate, JobUpdate, JobResponse
from app.core.dependencies import get_current_employer

router = APIRouter(prefix="/api/jobs", tags=["Jobs"])


@router.get("", response_model=List[JobResponse])
def list_jobs(
    title: Optional[str] = Query(None, description="Search by job title or keyword"),
    location: Optional[str] = Query(None, description="Search by city, state, or Remote"),
    category: Optional[str] = Query(None, description="Filter by job category"),
    job_type: Optional[JobType] = Query(None, description="Filter by employment type"),
    skills: Optional[str] = Query(None, description="Filter by required skills"),
    min_salary: Optional[float] = Query(None, ge=0, description="Minimum salary"),
    max_experience: Optional[int] = Query(None, ge=0, description="Maximum required experience"),
    db: Session = Depends(get_db)
):
    query = (
        db.query(Job)
        .options(joinedload(Job.company), joinedload(Job.applications))
        .filter(Job.status == JobStatus.APPROVED)
    )

    if title:
        search_term = f"%{title.strip()}%"
        query = query.filter(
            or_(
                Job.title.ilike(search_term),
                Job.description.ilike(search_term),
                Job.skills_required.ilike(search_term)
            )
        )

    if location:
        query = query.filter(Job.location.ilike(f"%{location.strip()}%"))

    if category:
        query = query.filter(Job.category.ilike(f"%{category.strip()}%"))

    if job_type:
        query = query.filter(Job.job_type == job_type)

    if skills:
        skill_list = [s.strip() for s in skills.split(",") if s.strip()]
        for skill in skill_list:
            query = query.filter(Job.skills_required.ilike(f"%{skill}%"))

    if min_salary is not None:
        query = query.filter(
            or_(Job.salary_max >= min_salary, Job.salary_min >= min_salary)
        )

    if max_experience is not None:
        query = query.filter(Job.experience_min <= max_experience)

    jobs = query.order_by(Job.created_at.desc()).all()
    results = []
    for job in jobs:
        item = JobResponse.model_validate(job)
        item.applicants_count = len(job.applications)
        results.append(item)
    return results


@router.get("/{job_id}", response_model=JobResponse)
def get_job_details(job_id: int, db: Session = Depends(get_db)):
    job = (
        db.query(Job)
        .options(joinedload(Job.company), joinedload(Job.applications))
        .filter(Job.id == job_id)
        .first()
    )
    if not job:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Job not found")

    response = JobResponse.model_validate(job)
    response.applicants_count = len(job.applications)
    return response


@router.post("", response_model=JobResponse, status_code=status.HTTP_201_CREATED)
def create_job(
    payload: JobCreate,
    current_user: User = Depends(get_current_employer),
    db: Session = Depends(get_db)
):
    employer = (
        db.query(EmployerProfile)
        .options(joinedload(EmployerProfile.company))
        .filter(EmployerProfile.user_id == current_user.id)
        .first()
    )
    if not employer or not employer.company:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please complete your company profile before posting a job."
        )

    if payload.salary_min and payload.salary_max and payload.salary_min > payload.salary_max:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Minimum salary cannot exceed maximum salary."
        )

    new_job = Job(
        company_id=employer.company.id,
        title=payload.title.strip(),
        category=payload.category.strip(),
        description=payload.description.strip(),
        requirements=payload.requirements,
        skills_required=payload.skills_required,
        location=payload.location.strip(),
        job_type=payload.job_type,
        salary_min=payload.salary_min,
        salary_max=payload.salary_max,
        experience_min=payload.experience_min,
        experience_max=payload.experience_max,
        vacancies=payload.vacancies,
        deadline=payload.deadline,
        status=JobStatus.APPROVED  # Auto-approved for immediate visibility; Admin can moderate anytime
    )
    db.add(new_job)
    db.commit()
    db.refresh(new_job)
    return new_job


@router.put("/{job_id}", response_model=JobResponse)
def update_job(
    job_id: int,
    payload: JobUpdate,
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
            detail="You are not authorized to edit this job post"
        )

    update_data = payload.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(job, key, value)

    db.commit()
    db.refresh(job)
    return job


@router.delete("/{job_id}", status_code=status.HTTP_200_OK)
def delete_job(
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
            detail="You are not authorized to delete this job post"
        )

    db.delete(job)
    db.commit()
    return {"message": "Job deleted successfully"}
