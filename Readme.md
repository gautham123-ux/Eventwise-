# EventWise MongoDB Setup

## Prerequisites
- MongoDB installed and running locally on `mongodb://localhost:27017/`
- Python with pymongo library installed (`pip install pymongo`)

## Installation Steps
1. Clone the EventWise repository.
2. Navigate to the project directory.

## MongoDB Setup
1. Open a terminal window.
2. Start MongoDB if it's not already running.
3. Run the following command to connect to MongoDB:
    ```
    mongo
    ```
4. Create the 'eventwise' database:
    ```
    use eventwise
    ```

## Collections Creation
Run the following Python script to create collections with field validation:

```python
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
            'user_id': {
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
