from django.db import models


class Project(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    slug = models.SlugField(unique=True, null=True, blank=True)
    image = models.ImageField(upload_to='projects/')
    
    def __str__(self):
        return self.name
        