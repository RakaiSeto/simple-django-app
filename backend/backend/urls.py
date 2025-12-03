from django.contrib import admin
from django.urls import path
from core.views import index, items_api, item_detail_api

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', index),

    # API CRUD
    path('api/items/', items_api),
    path('api/items/<int:id>/', item_detail_api),
]
