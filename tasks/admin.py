from django.contrib import admin
from .models import Task

# Register your models here.
admin.site.register(Task)

# This registers the Task model with the Django admin site.