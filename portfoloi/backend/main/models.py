from django.db import models


class Skill(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    tech = models.CharField(max_length=300, blank=True, help_text='Comma-separated tech list')
    link = models.URLField(blank=True)
    cover = models.ImageField(upload_to='projects/', blank=True, null=True)

    def tech_list(self):
        return [t.strip() for t in self.tech.split(',') if t.strip()]

    def __str__(self):
        return self.title


class Profile(models.Model):
    name = models.CharField(max_length=200, default='Rama Gaikwad')
    summary = models.TextField(blank=True)
    image = models.ImageField(upload_to='profiles/', blank=True, null=True)
    skills = models.ManyToManyField(Skill, blank=True)

    def __str__(self):
        return self.name
