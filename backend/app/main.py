from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Student Management Portal API",
    description="Backend APIs for Student Management",
    version="1.0.0"
)

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "Student Management Portal API is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "application": "student-management-backend"
    }


@app.get("/api/dashboard")
def dashboard():
    return {
        "total_students": 0,
        "active_students": 0,
        "inactive_students": 0,
        "departments": 0
    }
