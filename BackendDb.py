from pymongo import MongoClient

# Connect to MongoDB
client = MongoClient('mongodb://localhost:27017/')

# Access the 'eventwise' database
db = client['eventwise']

# Create the 'users' collection with field validation
db.create_collection('users', validator={
    '$jsonSchema': {
        'bsonType': 'object',
        'required': ['username', 'password', 'role'],
        'properties': {
            'user_id': {python3 Backend.py
                'bsonType': 'int'
            },
            'username': {
                'bsonType': 'string'
            },
            'password': {
                'bsonType': 'string'
            },
            'role': {
                'bsonType': 'string',
                'enum': ['user', 'organizer']
            }
        }
    }
})

# Create empty collections for ratings, events, and booking
db.create_collection('ratings')
db.create_collection('events')
db.create_collection('booking')
