from django.http import JsonResponse, HttpResponseNotAllowed
from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
import json
from .models import Item

def index(request):
    return render(request, "index.html")

# READ ALL + CREATE
@csrf_exempt
def items_api(request):
    if request.method == "GET":
        items = list(Item.objects.values())
        return JsonResponse(items, safe=False)

    if request.method == "POST":
        data = json.loads(request.body)
        item = Item.objects.create(
            name=data["name"],
            quantity=data["quantity"]
        )
        return JsonResponse({"id": item.id, "message": "created"})

    return HttpResponseNotAllowed(["GET", "POST"])


# UPDATE + DELETE
@csrf_exempt
def item_detail_api(request, id):
    try:
        item = Item.objects.get(id=id)
    except Item.DoesNotExist:
        return JsonResponse({"error": "Item not found"}, status=404)

    if request.method == "PUT":
        data = json.loads(request.body)
        item.name = data["name"]
        item.quantity = data["quantity"]
        item.save()
        return JsonResponse({"message": "updated"})

    if request.method == "DELETE":
        item.delete()
        return JsonResponse({"message": "deleted"})

    return HttpResponseNotAllowed(["PUT", "DELETE"])
