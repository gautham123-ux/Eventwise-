from flask import Flask, request, jsonify, session
from pymongo import MongoClient
from bson.objectid import ObjectId
from flask_cors import CORS


app = Flask(__name__)
CORS(app, origins='*', supports_credentials=True)
# MongoDB Connection
client = MongoClient('mongodb://localhost:27017/')
db = client['eventwise']
app.config['SECRET_KEY'] = 'eventbrite'
app.config['SESSION_TYPE'] = 'filesystem'

# Register
@app.route('/register', methods=['POST'])
def register():
    try:
        data = request.json
        name = data['name']
        gender = data['gender']
        username = data['username']
        dob = data['dob']
        password = data['password']
        role = data['role']
        users_collection = db['users']
        existing_user = users_collection.find_one({'username': username})
        if existing_user:
            return jsonify({'message': 'Username already exists.'}), 400
        user_id = users_collection.insert_one({'name': name,'gender': gender,'username': username,'dob': dob, 'password': password, 'role': role}).inserted_id

        return jsonify({'message': 'Registration successful', 'user_id': str(user_id)}), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Login
@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')
        if not username or not password:
            return jsonify({'message': 'Username or password missing'}), 400
        user = db.users.find_one({'username': username, 'password': password})

        if user:


            session['username'] = username
            session['role'] = user.get('role')
            session['userid'] = str(user.get('_id'))

            return jsonify({
                'message': 'Login successful',
                'username': session['username'],
                'role': session['role'],
                'userid': session['userid'],
            }), 200
        else:
            return jsonify({'message': 'Invalid username or password'}), 401
    except Exception as e:
        return jsonify({'message': 'An error occurred: {}'.format(str(e))}), 500

# Logout
@app.route('/logout', methods=['POST'])
def logout():
    session.clear()  
    return jsonify({'message': 'Logout successful'}), 200


# Create events
@app.route('/events', methods=['POST'])
def create_event():
    data = request.json
    event = {
        
        'title': data.get('title'),
        'type': data.get('type'),
        'description': data.get('description'),
        'startDate': data.get('startDate'),
        'endDate': data.get('endDate'),
        'organizer': data.get('organizer'),
        'organizerId':data.get('organizerId'),
        'ticketType': data.get('ticketType'),
        'ticketRate': data.get('ticketRate'),
        'targetAudience': data.get('targetAudience'),
        'speakerBios': data.get('speakerBios'),
        'socialMediaLinks': data.get('socialMediaLinks'),
        'agenda': data.get('agenda'),
        'eventTags': data.get('eventTags'),
        'venue': data.get('venue'),
        'availableTickets':data.get('availableTickets'),
        'eventStatus':'Open',
        'promotionalItems': data.get('promotionalItems', None),
        'tailoredQn':data.get('tailoredQn')
    }
    print(event)
    events_collection = db['events']
    try:
        events_collection.insert_one(event)
        return jsonify({'message': 'Event created successfully'}), 201
    except Exception as e:
        print("Exception:", str(e))
        return jsonify({'message': 'Error creating event.'}), 500

# Update event
@app.route('/events/<string:event_id>', methods=['PUT'])
def update_event(event_id):
    data = request.json
    organizer_id = data.get('organizerId') 

    if not organizer_id:
        return jsonify({'message': 'Organizer ID required'}), 400

    events_collection = db['events']
    event = events_collection.find_one({'_id': ObjectId(event_id)})

    if event and event.get('organizerId') == organizer_id: 
        updated_event = {
            'title': data.get('title'),
            'type': data.get('type'),
            'description': data.get('description'),
            'startDate': data.get('startDate'),
            'endDate': data.get('endDate'),
            'organizerId': organizer_id,  
            'ticketType': data.get('ticketType'),
            'ticketRate': data.get('ticketRate'),
            'targetAudience': data.get('targetAudience'),
            'speakerBios': data.get('speakerBios'),
            'socialMediaLinks': data.get('socialMediaLinks'),
            'agenda': data.get('agenda'),
            'eventTags': data.get('eventTags'),
            'venue': data.get('venue'),
            'eventStatus': data.get('eventStatus'),
            'availableTickets': data.get('availableTickets'),
            'promotionalItems': data.get('promotionalItems', None),
            'tailoredQn': data.get('tailoredQn')
        }
        try:
            event_id_obj = ObjectId(event_id)
            events_collection.update_one({'_id': event_id_obj}, {'$set': updated_event})

            return jsonify({'message': 'Event updated successfully'}), 200
        except Exception as e:
            print("Exception:", str(e))
            return jsonify({'message': 'Error updating event. Please try again later'}), 500
    else:
        return jsonify({'message': 'Permission denied'}), 403

# Findby id
@app.route('/get_event_by_id/<event_id>', methods=['GET'])
def get_event_by_id(event_id):
    if not event_id:
        return jsonify({'error': 'Event ID is required'}), 400

    event_collection = db['events']
    event = event_collection.find_one({'_id': ObjectId(event_id)})

    if event:
        event['_id'] = str(event['_id'])
        return jsonify({'success': True, 'data': event}), 200
    else:
        return jsonify({'success': False, 'message': 'Event not found'}), 404
    
# Get event by organizer
@app.route('/get_event_by_organizer/<organizer_id>', methods=['GET'])
def get_event_by_organizer(organizer_id):
    if not organizer_id:
        return jsonify({'error': 'Organizer ID is required'}), 400

    event_collection = db['events']
    events = event_collection.find({'organizerId': organizer_id})


    event_list = []
    for event in events:
        event['_id'] = str(event['_id'])
        event_list.append(event)



    if event_list:
        return jsonify({'success': True, 'data': event_list}), 200
    else:
        return jsonify({'success': False, 'message': 'No events found for the organizer'}), 404
    
# Get events
@app.route('/get_events', methods=['POST'])
def get_events():
    data = request.json
    role = data.get('role')

    if role == 'user':
        events_collection = db['events']
        events = list(events_collection.find())
        for event in events:
            event['_id'] = str(event['_id'])

        return jsonify({'events': events}), 200, {'Content-Type': 'application/json'}
    else:
        return jsonify({'message': 'Only users can view events'}), 403

# Book tickets
@app.route('/book_tickets', methods=['POST'])
def book_tickets():
    data = request.json
    events_id = data.get('events_id')
    user_id = data.get('user_id')
    num_tickets = data.get('num_tickets')
    questions=data.get('questions')

    users_collection = db['users']
    user = users_collection.find_one({'_id': ObjectId(user_id)})

    if user and user.get('role') == 'user':
        try:
            num_tickets = int(num_tickets)

            events_collection = db['events']
            event = events_collection.find_one({'_id': ObjectId(events_id)})

            if event and event['availableTickets'] >= num_tickets:
                events_collection.update_one({'_id': ObjectId(events_id)}, {'$inc': {'availableTickets': -num_tickets}})
                username = user['username']

                booking = {
                    'events_id': events_id,
                    'user_id': user_id,
                    'num_tickets': num_tickets,
                    'username': username,
                    'questions':questions
                }
                bookings_collection = db['bookings']
                inserted_booking = bookings_collection.insert_one(booking)
                booking['_id'] = str(inserted_booking.inserted_id) 
                
                return jsonify({'message': 'Tickets booked successfully', 'booking': booking}), 201
            else:
                return jsonify({'message': 'Event does not exist or tickets are not available'}), 404
        except ValueError:
            return jsonify({'message': 'Invalid num_tickets value.'}), 400
    else:
        return jsonify({'message': 'Only users can book tickets'}), 403

# Get bookings
@app.route('/getbookings/<user_id>', methods=['GET'])
def get_bookings_by_user(user_id):
    bookings_collection = db['bookings']
    user_bookings = list(bookings_collection.find({'user_id': user_id}))


    if user_bookings:
        
        for booking in user_bookings:
            booking['_id'] = str(booking['_id'])
        
        return jsonify({'user_id': user_id, 'bookings': user_bookings}), 200
    else:
        return jsonify({'message': 'No bookings found for the user'}), 404

# Add ratings
@app.route('/addratings/<string:event_id>', methods=['POST'])
def add_rating(event_id):
    data = request.json
    rating = data.get('rating')
    review = data.get('review')



    if not (1 <= rating <= 5):
        return jsonify({'message':'Rating must be between 1 and 5'}), 400

    events_collection = db['events']
    event = events_collection.find_one({'_id': ObjectId(event_id)})

    if event:
        ratings_collection = db['ratings']
        rating_id = ratings_collection.insert_one({
            'event_id': event_id,
            'rating': rating,
            'review': review
        }).inserted_id

        return jsonify({'message': 'Rating added successfully', 'rating_id': str(rating_id)}), 201
    else:
        return jsonify({'message': 'Event does not exist'}), 404

# Get ratings
@app.route('/ratings/<string:event_id>', methods=['GET'])
def get_ratings(event_id):
    ratings_collection = db['ratings']
    ratings = list(ratings_collection.find({'event_id': event_id}))

    if ratings:
        for rating in ratings:
            rating['_id'] = str(rating['_id'])

        return jsonify({'ratings': ratings}), 200
    else:
        return jsonify({'message': 'No ratings found for this event'}), 204

if __name__ == '__main__':
    app.run(debug=True)