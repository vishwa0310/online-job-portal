import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.core.config import settings
from app.database import engine, Base, SessionLocal
from app.services.seed_data import seed_initial_data
from app.routes import auth, users, jobs, applications, employers, admin


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create database tables automatically on startup
    Base.metadata.create_all(bind=engine)
    os.makedirs(os.path.join(settings.UPLOAD_DIR, "resumes"), exist_ok=True)

    # Seed initial demo accounts and jobs
    db = SessionLocal()
    try:
        seed_initial_data(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="REST API for HireSphere Online Job Portal with JWT Auth and Role-Based Access Control",
    lifespan=lifespan,
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount uploads directory for serving resumes
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Include Modular Routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(employers.router)
app.include_router(jobs.router)
app.include_router(applications.router)
app.include_router(admin.router)


@app.get("/", tags=["Health Check"])
def root():
    return {
        "status": "online",
        "project": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "docs_url": "/docs"
    }
