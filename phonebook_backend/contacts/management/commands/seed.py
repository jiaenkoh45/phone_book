from django.core.management.base import BaseCommand
from contacts.models import Contact

class Command(BaseCommand):
    help = 'Seed database with sample contacts'

    def handle(self, *args, **kwargs):
        Contact.objects.all().delete()

        contacts = [
            { "first_name": "Aisha",    "last_name": "Rahman",  "phone": "+60 12-345 6789", "address": "12, Jalan Diplomatik 3/4, Putrajaya, 62050"        },
            { "first_name": "Benjamin", "last_name": "Hartley", "phone": "+60 11-234 5678", "address": "45, Jalan Ampang, Kuala Lumpur, 50450"             },
            { "first_name": "Chloe",    "last_name": "Tan",     "phone": "+60 16-789 0123", "address": "88, Jalan SS2/24, Petaling Jaya, 47300"            },
            { "first_name": "David",    "last_name": "Lim",     "phone": "+60 19-456 7890", "address": "3, Lorong Gurney, Georgetown, Penang, 10250"       },
            { "first_name": "Elena",    "last_name": "Vasquez", "phone": "+60 17-321 0987", "address": "22, Jalan Bukit Bintang, Kuala Lumpur, 55100"      },
            { "first_name": "Farhan",   "last_name": "Ismail",  "phone": "+60 18-654 3210", "address": "7, Jalan Laksamana, Melaka, 75000"                 },
            { "first_name": "Grace",    "last_name": "Wong",    "phone": "+60 13-567 8901", "address": "19, Jalan Telawi 2, Bangsar, Kuala Lumpur, 59100"  },
            { "first_name": "Hassan",   "last_name": "Ali",     "phone": "+60 11-890 1234", "address": "5, Persiaran Perdana, Presint 2, Putrajaya, 62100" },
            { "first_name": "Irene",    "last_name": "Chen",    "phone": "+60 16-012 3456", "address": "31, Jalan Masjid India, Kuala Lumpur, 50100"       },
            { "first_name": "James",    "last_name": "Park",    "phone": "+60 19-678 9012", "address": "14, Jalan Kerinchi, Bangsar South, KL, 59200"      },
        ]

        for data in contacts:
            Contact.objects.create(**data)
            self.stdout.write(f"Created: {data['first_name']} {data['last_name']}")

        self.stdout.write(self.style.SUCCESS(f'\nSuccessfully seeded {len(contacts)} contacts'))