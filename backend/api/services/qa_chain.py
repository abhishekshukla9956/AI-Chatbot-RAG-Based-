from langchain_google_genai import ChatGoogleGenerativeAI
from .vectorstore import query_vectorstore
from .config import GEMINI_MODEL


def rag_query(question, top_k=3):
    docs = query_vectorstore(question, top_k=top_k)
    context = "\n\n".join([d.page_content for d in docs])

    llm = ChatGoogleGenerativeAI(model="gemini-1.5-flash", temperature=0)

    prompt = f"""
    Use the following context to answer the question.

    Context:
    {context}

    Question:
    {question}

    Answer:
    """

    response = llm.invoke(prompt)
    return response.content
