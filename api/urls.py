from django.contrib import admin
from django.urls import path, include
from .views import ProjectListAPIViev, ProjectDetailView


app_name = 'api'

urlpatterns = [

   path('project/', ProjectListAPIViev.as_view(), name='project-list'),
   path('project/<slug:slug>/', ProjectDetailView.as_view(), name='project-detail'),
] 