from django.contrib import admin
from .models import Profile, Skill, Project


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('name',)


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ('name',)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title','link')
    search_fields = ('title','tech')
