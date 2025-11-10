from rest_framework import serializers
from .models import QrCodeText,QrCodeVcard,QrCodeURL

class QrCodeTextSerializer(serializers.ModelSerializer):
    class Meta:
        model = QrCodeText
        fields = '__all__'

class QrCodeVCardSerializer(serializers.ModelSerializer):
    class Meta:
        model = QrCodeVcard
        fields = '__all__'

class QrCodeURLSerializer(serializers.ModelSerializer):
    class Meta:
        model = QrCodeURL
        fields = '__all__'