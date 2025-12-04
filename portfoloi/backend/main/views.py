from django.shortcuts import render
from .models import Profile, Project


def index(request):
    profile = Profile.objects.first()
    projects = Project.objects.all()
    context = {
        'profile': profile,
        'projects': projects,
    }
    return render(request, 'index.html', context)
