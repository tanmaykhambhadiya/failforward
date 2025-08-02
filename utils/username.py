import random

ADJECTIVES = ['healing', 'broken', 'brave', 'silent', 'gentle', 'hopeful', 'lost', 'rising']
ANIMALS = ['phoenix', 'swan', 'wolf', 'lion', 'sparrow', 'tiger', 'dove', 'owl']

def generate_username(name, gender, age):
    adj = random.choice(ADJECTIVES)
    animal = random.choice(ANIMALS)
    return f"{adj}_{animal}_{age}"
