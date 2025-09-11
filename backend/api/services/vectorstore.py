from pinecone import Pinecone as PineconeClient
from langchain_pinecone import PineconeVectorStore
from .embeddings import get_embeddings
from .config import PINECONE_API_KEY, PINECONE_INDEX

pc = PineconeClient(api_key=PINECONE_API_KEY)

# Existing vectorstore (index bana hua hai)
VECTORSTORE = PineconeVectorStore.from_existing_index(
    index_name=PINECONE_INDEX,
    embedding=get_embeddings()
)


def add_to_vectorstore(texts):
    """Upload text chunks to vectorstore"""
    global VECTORSTORE
    if not texts:
        return
    VECTORSTORE.add_texts(texts)


def query_vectorstore(query, top_k=3):
    """Search relevant docs"""
    global VECTORSTORE
    docs = VECTORSTORE.similarity_search(query, k=top_k)
    return docs
