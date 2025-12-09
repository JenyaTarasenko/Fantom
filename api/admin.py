from django.contrib import admin
from .models import Project

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('name', 'description', 'slug', 'image')
    list_filter = ('name', 'description', 'slug', 'image')
    search_fields = ('name', 'description', 'slug', 'image')
    ordering = ('name', 'description', 'slug', 'image')
    # для автоматического слага важноо
    prepopulated_fields = {"slug": ("name",)}
    

