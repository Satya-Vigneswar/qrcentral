from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .serializers import QrCodeTextSerializer,QrCodeVCardSerializer,QrCodeURLSerializer
# Create your views here.

from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from io import BytesIO
from django.core.files.base import ContentFile
import qrcode
import base64
import json
from .models import QrCodeText,QrCodeURL,QrCodeVcard

@csrf_exempt
def generate_qr(request):
    if request.method == "POST":
        body = json.loads(request.body)
        text = body.get("text", "")

        # generate the QR
        qr_img = qrcode.make(text)
        buffer = BytesIO()
        qr_img.save(buffer, format="PNG")
        img_base64 = base64.b64encode(buffer.getvalue()).decode()

        return JsonResponse({"qr": img_base64})

    return JsonResponse({"error": "POST only"}, status=400)

class TextQrListCreateAPIView(generics.ListCreateAPIView):
    queryset = QrCodeText.objects.all().order_by('-id')
    serializer_class = QrCodeTextSerializer
    permission_classes = [AllowAny]

class VCardQrListCreateAPIView(generics.ListCreateAPIView):
    queryset = QrCodeVcard.objects.all().order_by('-id')
    serializer_class = QrCodeVCardSerializer
    permission_classes = [AllowAny]

class URLQrListCreateAPIView(generics.ListCreateAPIView):
    queryset = QrCodeURL.objects.all().order_by('-id')
    serializer_class = QrCodeURLSerializer
    permission_classes = [AllowAny]




@csrf_exempt
def generate_url_qr(request):
    if request.method == "POST":
        body = json.loads(request.body)
        url = body.get("url", "")

        # generate the QR
        qr_img = qrcode.make(url)
        buffer = BytesIO()
        qr_img.save(buffer, format="PNG")
        img_base64 = base64.b64encode(buffer.getvalue()).decode()

        return JsonResponse({"qr": img_base64})

    return JsonResponse({"error": "POST only"}, status=400)


# @csrf_exempt
# def save_qr(request):
#     """
#     This endpoint saves the QR code info to database.
#     It expects: title, type, text, and base64 QR image.
#     """
#     if request.method == "POST":
#         body = json.loads(request.body)
#         title = body.get("title", "")
#         qr_type = body.get("type", "")
#         text = body.get("text", "")
#         qr_base64 = body.get("qr", "")

#         if not qr_base64:
#             return JsonResponse({"error": "QR image missing"}, status=400)

#         # decode base64 image and save to model
#         image_data = base64.b64decode(qr_base64.split(",")[-1])
#         qr_obj = QrCodeText(title=title, type=qr_type, text=text)
#         qr_obj.image.save(f"{title or 'qr'}_image.png", ContentFile(image_data))
#         qr_obj.save()

#         return JsonResponse({"message": "QR saved successfully", "id": qr_obj.id})

#     return JsonResponse({"error": "POST only"}, status=400)


from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from io import BytesIO
import qrcode
import base64
import json


@csrf_exempt
def generate_vcard_qr(request):
    if request.method == "POST":
        body = json.loads(request.body)

        title = body.get("title", "untitled")
        name = body.get("name", "")
        surname = body.get("surname", "")
        phone = body.get("phone", "")
        email = body.get("email", "")
        personalwebsite = body.get("personalwebsite", "")
        street = body.get("street", "")
        housenumber = body.get("housenumber", "")
        postalcode = body.get("postalcode", "")
        city = body.get("city", "")
        state = body.get("state", "")
        country = body.get("country", "")
        company = body.get("company", "")
        jobtitle = body.get("jobtitle", "")

        # Create vCard formatted text
        vcard_text = f"""BEGIN:VCARD
VERSION:3.0
N:{surname};{name}
FN:{name} {surname}
ORG:{company}
TITLE:{jobtitle}
TEL:{phone}
EMAIL:{email}
URL:{personalwebsite}
ADR;TYPE=work:;;{street} {housenumber};{city};{state};{postalcode};{country}
END:VCARD
"""

        # Generate QR code
        qr_img = qrcode.make(vcard_text)
        buffer = BytesIO()
        qr_img.save(buffer, format="PNG")
        img_base64 = base64.b64encode(buffer.getvalue()).decode()

        return JsonResponse({
            "qr": img_base64,
            "message": "vCard QR generated successfully!"
        })

    return JsonResponse({"error": "POST only"}, status=400)


from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.core.files.base import ContentFile
import base64
import json
from .models import QrCodeText, QrCodeVcard, QrCodeURL


@csrf_exempt
def save_qr(request):
    """
    Saves the QR code info to database.
    Handles both text and vcard QR types.
    """
    if request.method == "POST":
        body = json.loads(request.body)
        title = body.get("title", "")
        qr_type = body.get("type", "")
        qr_base64 = body.get("qr", "")

        if not qr_base64:
            return JsonResponse({"error": "QR image missing"}, status=400)

        image_data = base64.b64decode(qr_base64.split(",")[-1])

        # --- Handle TEXT QR ---
        if qr_type == "text":
            text = body.get("text", "")
            qr_obj = QrCodeText.objects.create(
                title=title or "untitled",
                type=qr_type,
                text=text
            )
            qr_obj.image.save(f"{title or 'qr'}_text.png", ContentFile(image_data), save=True)
            return JsonResponse({"message": "Text QR saved successfully", "id": qr_obj.id})

        # --- Handle VCARD QR ---
        elif qr_type == "vcard":
            qr_obj = QrCodeVcard.objects.create(
                title=title or "untitled",
                type=qr_type,
                name=body.get("name", ""),
                surname=body.get("surname", ""),
                phone=body.get("phone", ""),
                email=body.get("email", ""),
                personalwebsite=body.get("personalwebsite", ""),
                street=body.get("street", ""),
                housenumber=body.get("housenumber", 0),
                postalcode=body.get("postalcode", 0),
                city=body.get("city", ""),
                state=body.get("state", ""),
                country=body.get("country", ""),
                company=body.get("company", ""),
                jobtitle=body.get("jobtitle", "")
            )
            
            qr_obj.image.save(f"{title or 'qr'}_vcard.png", ContentFile(image_data), save=True)
            return JsonResponse({"message": "vCard QR saved successfully", "id": qr_obj.id})
        
        elif qr_type == "url":
            url = body.get("url", "")
            qr_obj = QrCodeURL.objects.create(
                title=title or "untitled",
                type=qr_type,
                url=url
            )
            qr_obj.image.save(f"{title or 'qr'}_text.png", ContentFile(image_data), save=True)
            return JsonResponse({"message": "URL QR saved successfully", "id": qr_obj.id})
        
        else:
            return JsonResponse({"error": "Invalid QR type"}, status=400)

    return JsonResponse({"error": "POST only"}, status=400)
