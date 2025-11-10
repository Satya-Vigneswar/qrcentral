from django.urls import path
from .views import generate_qr,save_qr,generate_vcard_qr,generate_url_qr,TextQrListCreateAPIView,VCardQrListCreateAPIView,URLQrListCreateAPIView
from .import views

urlpatterns = [
    path("qr/generate-qr/", generate_qr, name="generate_qr"),
    path("qr/save-qr/", views.save_qr, name="save_qr"),
    path("qr/generate-vcard/",views.generate_vcard_qr,name="generate_vcard"),
    path("qr/generate-url/",views.generate_url_qr,name="generate_url"),

    path("qrtext/",TextQrListCreateAPIView.as_view(),name='text-qr-list'),
    path("qrvcard/",VCardQrListCreateAPIView.as_view(),name='vcard-qr-list'),
    path("qrurl/",URLQrListCreateAPIView.as_view(),name='url-qr-list'),
]
