import os
from dotenv import load_dotenv

# Load .env file
load_dotenv()

# Gemini API Key
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Optional: Default Gemini embedding model
GEMINI_MODEL = os.getenv("GEMINI_MODEL")

PINECONE_API_KEY = os.getenv("PINECONE_API_KEY")
PINECONE_INDEX = os.getenv("PINECONE_INDEX")
PINECONE_ENVIRONMENT = "us-east-1"
