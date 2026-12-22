from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from app.database import get_db
from app.models.models import User, EmployerProfile, Company, Job
from app.schemas.schemas import (
    EmployerProfileResponse,
    CompanyUpdate,
    CompanyResponse,
    JobResponse,
)
from app.core.dependencies import get_current_employer

router = APIRouter(prefix="/api/employers", tags=["Employers & Companies"])


@router.get("/profile", response_model=EmployerProfileResponse)
def get_employer_profile(
    current_user: User = Depends(get_current_employer),
    db: Session = Depends(get_db)
):
    employer = (
        db.query(EmployerProfile)
        .options(joinedload(EmployerProfile.user), joinedload(EmployerProfile.company))
        .filter(EmployerProfile.user_id == current_user.id)
        .first()
    )
    if not employer:
        employer = EmployerProfile(user_id=current_user.id)
        db.add(employer)
        db.flush()
        company = Company(employer_id=employer.id, name=f"{current_user.full_name}'s Company")
        db.add(company)
        db.commit()
        db.refresh(employer)
    return employer


@router.put("/company", response_model=EmployerProfileResponse)
def update_company_profile(
    payload: CompanyUpdate,
    current_user: User = Depends(get_current_employer),
    db: Session = Depends(get_db)
):
    employer = (
        db.query(EmployerProfile)
        .options(joinedload(EmployerProfile.company))
        .filter(EmployerProfile.user_id == current_user.id)
        .first()
    )
    if not employer:
        employer = EmployerProfile(user_id=current_user.id)
        db.add(employer)
        db.flush()

    if payload.designation is not None:
        employer.designation = payload.designation
    if payload.phone is not None:
        employer.phone = payload.phone

    company = employer.company
    if not company:
        company = Company(
            employer_id=employer.id,
            name=payload.name or f"{current_user.full_name}'s Company"
        )
        db.add(company)
        db.flush()

    company_fields = [
        "name", "industry", "website", "location",
        "company_size", "founded_year", "description", "logo_url"
    ]
    data = payload.model_dump(exclude_unset=True)
    for field in company_fields:
        if field in data and data[field] is not None:
            setattr(company, field, data[field])

    db.commit()
    db.refresh(employer)
    return employer


@router.get("/my-jobs", response_model=List[JobResponse])
def get_employer_jobs(
    current_user: User = Depends(get_current_employer),
    db: Session = Depends(get_db)
):
    employer = db.query(EmployerProfile).filter(EmployerProfile.user_id == current_user.id).first()
    if not employer or not employer.company:
        return []

    jobs = (
        db.query(Job)
        .options(joinedload(Job.company), joinedload(Job.applications))
        .filter(Job.company_id == employer.company.id)
        .order_by(Job.created_at.desc())
        .all()
    )

    result = []
    for job in jobs:
        job_dict = JobResponse.model_validate(job)
        job_dict.applicants_count = len(job.applications)
        result.append(job_dict)
    return result


@router.get("/companies", response_model=List[CompanyResponse])
def list_featured_companies(db: Session = Depends(get_db)):
    return db.query(Company).order_by(Company.created_at.desc()).limit(12).all()
