from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Create the FastAPI app instance
app = FastAPI()

# Configure CORS (Cross-Origin Resource Sharing)
# This is important to allow our frontend (running on a different port)
# to communicate with this backend.
origins = [
    "http://localhost",
    "http://localhost:3000", # Assuming frontend runs on port 3000
    "http://localhost:8080", # A common alternative port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    """
    Root endpoint for the API.
    Returns a welcome message.
    """
    return {"message": "Hello from the Smart Class Buddy Backend!"}
