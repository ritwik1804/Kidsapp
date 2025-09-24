from fastapi import FastAPI

from . import database, models
from .routes import folders, notes, users

# Create tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="KidsNotes API")

# Routers
app.include_router(users.router)
app.include_router(notes.router)
app.include_router(folders.router)

@app.get("/")
def root():
    return {"message": "KidsNotes API is running 🚀"}
    return {"message": "KidsNotes API is running 🚀"}
    return {"message": "KidsNotes API is running 🚀"}
