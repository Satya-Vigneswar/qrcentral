from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()

class AdminRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('id','username', 'email', 'password')


    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.is_staff = True        # Admin flag (can access Django admin)
        user.is_superuser = True    # Superuser flag (full permissions)
        user.save()
        return user
    
class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        email = attrs.get('email')
        password = attrs.get('password')

        if not (email and password):
            raise serializers.ValidationError("Must include 'email' and 'password'.")

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            raise serializers.ValidationError("Invalid email or password.")

        if not user.check_password(password):
            raise serializers.ValidationError("Invalid email or password.")

        if not user.is_active:
            raise serializers.ValidationError("User account is disabled.")
        
        attrs['user'] = user
        return attrs
    
from django.contrib.auth import get_user_model
User = get_user_model()

class UsersSerializer(serializers.ModelSerializer):
    date_joined = serializers.SerializerMethodField()
    class Meta:
        model = User
        fields = ('id','username','email','date_joined')

    def get_date_joined(self, obj):
        return obj.date_joined.date()  # shows only YYYY-MM-DD
