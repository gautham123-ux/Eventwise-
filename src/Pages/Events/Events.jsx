import { useState, useEffect } from 'react';
import './Events.css';
import { Nav } from '../../Components/Nav'; // Corrected import statement
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Events = () => {
    const navigate = useNavigate(); 
    const [eventData, setEventData] = useState([]);
    const [selectedType, setSelectedType] = useState('');

    useEffect(() => {
        const getEventData = async () => {
            try {
                const data = {
                    role: 'user'
                };
                const response = await axios.post("http://127.0.0.1:5000/get_events", data);
                console.log(response.data)
                setEventData(response.data.events || []);
            } catch (error) {
                console.error("Error fetching event data:", error);
            }
        };
        getEventData();
    }, []); 

    const handleTypeChange = (event) => {
        setSelectedType(event.target.value);
    };
    
    const formatDateTime = (dateString) => {
        const date = new Date(dateString);
        const formattedDate = date.toLocaleDateString(undefined, {
            weekday: 'long',
            month: 'short',
            day: 'numeric',
        });
        const formattedTime = date.toLocaleTimeString(undefined, {
            hour: 'numeric',
            minute: 'numeric',
        });
        return ` ${formattedDate} at ${formattedTime} `;
    };

    const filteredEvents = selectedType ? eventData.filter(event => event.type === selectedType) : eventData;

    return (
        <div className='container-fluid m-0 p-0 ' style={{ fontFamily: "Rubik", backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
            <Nav />
            <div className="row mt-5 pt-5  m-0 p-0">
                <div className="col-md-2">
                    <div className="card my-4">
                        <h2 className="card-header">Filters</h2>
                        <div className="card-body">
                            <p className="card-text">Sort by Event Type:</p>
                            <select className="form-select mb-2" onChange={handleTypeChange}>
                                <option value="">All</option>
                                <option value="Concert or Performance">Concert or Performance</option>
                                <option value="Conference">Conference</option>
                                <option value="Course, Training or Workshop">Course, Training or Workshop</option>
                                <option value="Festival or Fair">Festival or Fair</option>
                                <option value="Game or Competition">Game or Competition</option>
                                <option value="Meeting or Networking Event">Meeting or Networking Event</option>
                                <option value="Seminar or Talk">Seminar or Talk</option>
                                <option value="Tournament">Tournament</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="col-md-10">
                    <h5 className="mt-4">Upcoming Events</h5>
                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                        {/* Mapping over filtered events */}
                        {filteredEvents.map(event => (
                            <div className="col" key={event._id} >

                                <div className="card card-event" onClick={() => navigate(`/user/eventdetails?event_id=${event._id}`)}>
                                    <div className="card-body m-0 p-0">
                                        <div className="event-image m-auto justify-content-center ">
                                            <p className={`px-3 py-1 m-2 ${event.eventStatus !== "Open" && "closed"}`}>{event.eventStatus}</p>
                                            <img src="https://via.placeholder.com/1080x480" className="image-event" alt={`Event: ${event.title}`} />
                                        </div>
                                        <div className="event-info px-2 py-3 m-0 ">
                                            <h4 className='text'>{event.title}</h4>
                                            <p className='text pb-1' style={{ fontWeight: '500' }}>{formatDateTime(event.startDate)}</p>
                                            <p className='text pb-1'>{event.venue}</p>
                                            <p className='text pb-1' style={{ fontWeight: '500', 'color': '#252525', opacity: '0.9' }}><img className='me-1' src={`https://ui-avatars.com/api/?name=${event.organizer}`} alt="" width={20} style={{ borderRadius: '50%' }} /> {event.organizer}</p>
                                            <div className="row d-flex flex-row justify-content-start p-0 m-0 pb-1 ">
                                                {/* <p className=' col-5 text p-0 my-0' >{event.type}</p> */}
                                                <p className=' col text p-0 my-0 ms-3' style={{ fontWeight: '500','color': '#252525'}}>{event.ticketType === 'paid' ? (<span>{event.ticketRate} $</span>) : (<span>Free</span>)}</p>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Events;
