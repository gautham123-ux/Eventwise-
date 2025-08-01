import axios from 'axios';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './BookEvent.css'
import { Nav } from '../../Components/Nav';
import { Calendar, MapPin } from 'react-feather';

const BookEvent = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const event_id = queryParams.get('event_id');
    const [event, setEvent] = useState([]);
    const [ticket, setTicket] = useState(1);
    const navigate = useNavigate();
    const [reviews, setReviews] = useState([]);
    const [tailoredQn, setTailoredQn] = useState([]);
    const [inputValues, setInputValues] = useState({});



    useEffect(() => {
        const getEventData = async () => {
            try {
                const response = await axios.get(`http://127.0.0.1:5000/get_event_by_id/${event_id}`);
                setEvent(response.data.data);
                setTailoredQn(response.data.data.tailoredQn || ["No Questions Found"])
            } catch (error) {
                console.error("Error fetching event data:", error);
            }
        };
        getEventData();
        const getRatingData = async () => {
            try {
                const response1 = await axios.get(`http://127.0.0.1:5000/ratings/${event_id}`);
                setReviews(response1.data.ratings || [])
            } catch (error) {
                console.error("Error fetching event data:", error);
            }
        }
        getRatingData();
    }, [event_id]);

    const formatDateTime = (dateString) => {
        const date = new Date(dateString);
        const formattedDate = date.toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
        const formattedTime = date.toLocaleTimeString(undefined, {
            hour: 'numeric',
            minute: 'numeric',
        });
        return `${formattedTime}, ${formattedDate}`;
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };
    const formatTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString(undefined, {
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
        });
    };

    function renderTagsAsButtons(tags) {
        const tagArray = tags ? tags.split('#').filter(tag => tag.trim() !== '') : [];
        return (
            <div className='my-4'>
                {tagArray.map((tag, index) => (
                    <button className='tagbtn px-3 py-2 mx-2 my-1' key={index} >{tag}</button>
                ))}
            </div>
        );
    }

    const handleIncrement = () => {
        setTicket(ticket + 1);
    };

    const handleDecrement = () => {
        if (ticket > 1) {
            setTicket(ticket - 1);
        }
    };

    const handleBooking = async () => {
        if (sessionStorage.getItem('type') === 'user') {
            try {
                const data = {
                    'events_id': event_id,
                    'user_id': sessionStorage.getItem('user_id'),
                    'num_tickets': ticket,
                    'questions':inputValues
                }
                const response = await axios.post("http://127.0.0.1:5000/book_tickets", data)
                console.log(response)
                navigate(`/success?status=${response.status}&data=${encodeURIComponent(JSON.stringify(response.data))}`);

            }
            catch (error) {
                console.error("Error Completing Booking", error);
            }
        }
        else {
            navigate('/login')
        }

    }
    // useEffect(() => {
    //     console.log(inputValues)
    // }, [inputValues])

    const handleInputChange = (e, label) => {
        const { value } = e.target;
        setInputValues(prevState => ({
            ...prevState,
            [label]: value,
        }));
    };
    return (
        <>
            <div className='container-fluid m-0 p-0 booking'>
                <Nav />
                <div className='pt-5 '>
                    <div className="pt-5 row m-auto p-0 m-0">
                        <div className="col-8 pb-5 px-4 ">
                            <div className="row mt-4 pt-4 px-2">
                                <h6>{formatDate(event.startDate)}</h6>
                                <h1>{event.title}</h1>
                            </div>
                            <div className="row d-flex flex-row justify-content-start mb-4  px-2">
                                <p className='d-flex justify-content-start align-items-center m-auto'>
                                    <span className=''>{event.type} By</span>
                                    <img className='ms-2' src={`https://ui-avatars.com/api/?name=${event.organizer}`} alt="" width={20} style={{ borderRadius: '50%' }} />
                                    <span className='ps-1'><b>{event.organizer}</b>  </span>
                                </p>
                            </div>
                            <div className="row my-4 py-4 px-2 organizer">
                                <p style={{ fontSize: '14px', fontWeight: '500' }}>{event.description}</p>
                            </div>
                            <div className="row my-4 py-4 px-2 ">
                                <h3>Date & Time</h3>
                                <div className="col-1 d-flex justify-content-center align-items-center py-2 ">
                                    <Calendar color='black' width={35} height={35} />
                                </div>
                                <div className="col-10 py-2">
                                    <div className="row">
                                        <p className='eventp'>{formatDateTime(event.startDate)}</p>
                                        <p className='eventp'>{formatTime(event.endDate)}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="row my-4 py-4 px-2 ">
                                <h3>Location</h3>
                                <p className='my-3 ps-4' style={{ fontSize: '15px' }}>
                                    <MapPin fill='black' stroke='white' />
                                    <span className=''>{event.venue}</span>
                                </p>
                            </div>
                            <div className="row my-4 py-4 px-2 organizer">
                                <h3>Tags</h3>
                                {renderTagsAsButtons(event.eventTags)}
                            </div>

                            <div className="row">
                                <p>
                                    <span className='pe-1'>For more vist:</span>
                                    <a href={event.socialMediaLinks} target="_blank" rel="noreferrer">{event.socialMediaLinks}</a>
                                </p>
                            </div>
                        </div>
                        <div className="col-4 p-2">
                            <div className='organizer m-0 p-0 p-5'>
                                <div className="row p-0 m-0">
                                    <div className="col-8 p-0 m-0">
                                        <h6 className=''>{event.title}</h6>
                                    </div>
                                    <div className="col-4 btn-group" role="group" aria-label="Basic example">
                                        <button type="button"
                                            className="btn cartbtn"
                                            onClick={() => handleIncrement()}> + </button>
                                        <button type="button"
                                            className="btn disabled cartbtn"
                                            style={{ borderColor: 'none' }}>{ticket}  </button>
                                        <button type="button" className="btn cartbtn"
                                            onClick={() => handleDecrement()}> - </button>
                                    </div>
                                </div>
                                <p className='' style={{ fontWeight: '500' }}>Ticket Type: {event.ticketType}</p>
                                {event.ticketType !== 'free' && (<p className=''>Ticket Rate: {event.ticketRate}</p>
                                )}

                                {tailoredQn[0] === 'No Questions Found'
                                    ?
                                    (<>
                                        <button className={`btn btn-login py-3 ${event.eventStatus !== "Open" && "disabled"}`}
                                            onClick={handleBooking} >
                                            Book ticket
                                        </button>
                                    </>)
                                    :
                                    (<>
                                        <button className={`btn btn-login py-3 ${event.eventStatus !== "Open" && "disabled"}`}
                                            data-bs-toggle="modal"
                                            data-bs-target="#BookingModal" >
                                            Procced With Booking
                                        </button>
                                    </>)
                                }
                            </div>
                            <div className="row reviewdiv p-0 m-0 mt-5">
                                <div className='organizer px-5 py-3'>
                                    <h3 className='pt-3'>Reviews</h3>
                                    {reviews.length === 0 ?
                                        (
                                            <p>No reviews found.</p>
                                        ) :
                                        (
                                            reviews.map(review => (
                                                <div className='row reviews' key={review._id}>
                                                    <p>"{review.review}" <span className='ps-4'>
                                                        {[...Array(review.rating)].map((_, index) => (
                                                            <span
                                                                key={index}
                                                                className={`ratings ${index + 1 <= review.rating ? 'highlighted' : ''}`}>
                                                                ★
                                                            </span>
                                                        ))}</span>
                                                    </p>
                                                </div>
                                            ))
                                        )}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <div className="modal fade" id="BookingModal" tabIndex="-1" aria-labelledby="BookingModalLabel" aria-hidden="true" style={{fontFamily:'Rubik'}}>
                <div className="modal-dialog  modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="BookingModalLabel"></h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <div className="row">
                                {tailoredQn.map(item => (
                                    <div key={item.label}>
                                        {item.type === 'text' && (
                                            <div>
                                                <label>{item.label}</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={inputValues[item.label] || ''}
                                                    onChange={(e) => handleInputChange(e, item.label)}
                                                />
                                            </div>
                                        )}
                                        {item.type === 'radio' && (
                                            <div>
                                                <label>{item.label}</label>
                                                {item.options.map((option, optionIndex) => (
                                                    <div key={optionIndex}>
                                                        <input
                                                            type="radio"
                                                            id={option}
                                                            name={item.label}
                                                            value={option}
                                                            className="form-check-input"
                                                            onChange={(e) => handleInputChange(e, item.label)}
                                                        />
                                                        <label htmlFor={option} className="form-check-label">{option}</label>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}

                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                className={`btn btn-login py-3 ${Object.keys(inputValues).length === 0 && "disabled"}`}
                                onClick={handleBooking}
                                disabled={Object.keys(inputValues).length === 0}
                                data-bs-dismiss="modal" aria-label="Close"
                            >
                                Book ticket
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BookEvent;
