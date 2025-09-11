from dotenv import load_dotenv
import google.generativeai as genai
from .config import GEMINI_API_KEY

load_dotenv()
genai.configure(api_key=GEMINI_API_KEY)


class GeminiEmbeddings:
    def __init__(self, model="models/embedding-001"):
        self.model = model

    def embed_documents(self, texts):
        return [genai.embed_content(model=self.model, content=t)["embedding"] for t in texts]

    def embed_query(self, text):
        return genai.embed_content(model=self.model, content=text)["embedding"]


def get_embeddings():
    return GeminiEmbeddings()
