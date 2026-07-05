from django.http import JsonResponse
from .models import Task
import json
from django.views.decorators.csrf import csrf_exempt
from django.shortcuts import render

# Create your views here.

# Landing page
def home(request):
    return render(request, "tasks/index.html")

# GEt all tasks
def get_tasks(request):
    tasks = list(Task.objects.values())
    print("=====================")
    print(tasks)
    return JsonResponse(tasks, safe=False)

@csrf_exempt # Cross site request forgery
def create_task(request):
    if request.method == 'POST':
        data = json.loads(request.body)

        task = Task.objects.create(
            title = data["title"],
            description = data["description"]
        )

        return JsonResponse({"message": "Task created", "id": task.id})
    
    return JsonResponse({"Error": "Only POST allowed"}, status=405)

@csrf_exempt
def update_task(request, task_id):
    if request.method == "PUT":
        data = json.loads(request.body)

        task = Task.objects.get(id=task_id)
        task.title = data["title"]
        task.description = data["description"]
        task.save()

        return JsonResponse({"message": "Task updated"})

    return JsonResponse({"error": "Only PUT allowed"}, status=405)

@csrf_exempt
def delete_task(request, task_id):
    if request.method == "DELETE":
        task = Task.objects.get(id=task_id)
        task.delete()

        return JsonResponse({"message": "Task deleted"})

    return JsonResponse({"error": "Only DELETE allowed"}, status=405)

'''
without csrf = it skips token validation 
'''