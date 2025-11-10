from django.db import models

# Create your models here.

class QrCodeText(models.Model):
    title = models.CharField(max_length=50,blank=True,default="untitled")
    type = models.CharField(max_length=10)
    text = models.CharField(max_length=255)
    image = models.ImageField(upload_to="qrcodes/",blank=True,null=True)
    created_at = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.title
    
class QrCodeURL(models.Model):
    title = models.CharField(max_length=50,blank=True,default="untitled")
    type = models.CharField(max_length=10)
    url = models.URLField()
    image = models.ImageField(upload_to="qrcodes/",blank=True,null=True)
    created_at = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.title

class QrCodeVcard(models.Model):
    title = models.CharField(max_length=50,blank=True,default="untitled")
    type = models.CharField(max_length=10)
    name = models.CharField(max_length=200)
    surname = models.CharField(max_length=50)
    phone = models.IntegerField()
    email = models.EmailField()
    personalwebsite = models.URLField()
    street = models.CharField()
    housenumber = models.CharField(max_length=20,blank=True,null=True,default="")
    postalcode = models.CharField(max_length=20,blank=True,null=True,default="")
    city = models.CharField(max_length=50)
    state = models.CharField(max_length=50)
    country = models.CharField(max_length=80)
    company = models.CharField()
    jobtitle = models.CharField()
    image = models.ImageField(upload_to="qrcodes/",blank=True,null=True)
    created_at = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.title
    
    

