patient = [
    {"name": "Adam", "age": 18},
    {"name": "Denzel", "age": 86},
    {"name": "Archie", "age": 67},
    {"name": "Victoria", "age": 45},
    {"name": "Charles", "age": 24},
    {"name": "Darwin", "age": 95},
    {"name": "Pontiff", "age": 105},
    {"name": "Davida", "age": 70},
    {"name": "Melda", "age": 89},
    {"name": "Marcos", "age": 19},
    ]

print("========== PATIENT QUEUE LIST ==========")
queue_number = 1

for patients in patient:
    if patients["age"] >= 60:
        priority = "Priority (Senior Citizen)"
        print(f"Queue Number: {queue_number}\nName: {patients['name']}\nAge: {patients['age']}\nStatus: {priority}\n")
        queue_number += 1

for patients in patient:
    if patients["age"] <= 59:
        priority = "Regular"
        print(f"Queue Number: {queue_number}\nName: {patients['name']}\nAge: {patients['age']}\nStatus: {priority}\n")
        queue_number += 1