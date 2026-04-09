from django.db import models

class Contact(models.Model):
    first_name = models.CharField(max_length=100)
    last_name  = models.CharField(max_length=100)
    initials   = models.CharField(max_length=5, blank=True)
    phone      = models.CharField(max_length=20)
    address    = models.TextField()

    def save(self, *args, **kwargs):
        self.initials = f"{self.first_name[0]}{self.last_name[0]}".upper()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"