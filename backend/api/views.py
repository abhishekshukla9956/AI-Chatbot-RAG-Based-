from .services.vectorstore import add_to_vectorstore, VECTORSTORE
from .services.qa_chain import rag_query
from .services.vectorstore import add_to_vectorstore, VECTORSTORE
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .serializers import RegisterSerializer, UserSerializer
from django.contrib.auth import get_user_model
from .services.embeddings import get_embeddings
from .services.qa_chain import rag_query
# ye JWT Token k liye

User = get_user_model()


@api_view(["POST"])
@permission_classes([AllowAny])
def register_user(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "User registered successfully"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_user_profile(request):
    serialzer = UserSerializer(request.user)
    return Response(serialzer.data)

# ye sab mera chatbot k liye hai


@api_view(["GET"])
@permission_classes([AllowAny])
def health(request):
    return Response({"status": "ok", "message": "Django + Pinecone Ready"})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def upload(request):
    text = request.data.get("text", "")
    if not text:
        return Response({"error": "No text provided"}, status=400)

    add_to_vectorstore([text])
    return Response({"message": "Text added successfully"})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def query(request):
    question = request.data.get("question", "")
    if not question:
        return Response({"error": "No question provided"}, status=400)

    answer = rag_query(question)
    return Response({"answer": answer})
