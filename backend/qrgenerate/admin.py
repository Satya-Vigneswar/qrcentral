from django.contrib import admin
from .models import QrCodeText,QrCodeVcard,QrCodeURL
# Register your models here.
admin.site.register(QrCodeText)
admin.site.register(QrCodeVcard)
admin.site.register(QrCodeURL)