from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Task
from .serializers import TaskSerializer
import requests

class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer

@api_view(['GET'])
def dashboard(request):
    total_tasks = Task.objects.count()

    status_counts = {
        'pending': Task.objects.filter(status='pending').count(),
        'in_progress': Task.objects.filter(status='in_progress').count(),
        'completed': Task.objects.filter(status='completed').count(),
    }

    priority_counts = {
        'low': Task.objects.filter(priority='low').count(),
        'medium': Task.objects.filter(priority='medium').count(),
        'high': Task.objects.filter(priority='high').count(),
    }

    return Response({
        'total_tasks': total_tasks,
        'status_counts': status_counts,
        'priority_counts': priority_counts,
    })

@api_view(['GET'])
def motivation(request):
    try:
        response = requests.get('https://api.quotable.io/random')
        if response.status_code == 200:
            data = response.json()
            return Response({
                'quote': data.get('content', ''),
                'author': data.get('author', ''),
            })
        else:
            return Response({
                'quote': 'Stay motivated and keep going!',
                'author': 'Unknown',
            })
    except Exception as e:
        return Response({
            'quote': 'Stay motivated and keep going!',
            'author': 'Unknown',
        })