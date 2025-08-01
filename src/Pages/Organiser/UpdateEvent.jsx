import { useEffect, useState } from 'react';
import './RegEvent.css'
import axios from 'axios';
import AddressSearchBar from './AddressSearch';

const UpdateEvents = ({ event }) => {
    const [showVenueInput, setShowVenueInput] = useState(true);
    const [eventData, setEventData] = useState(event || {
        title: '',
        type: '',
        description: '',
        startDate: '',
        endDate: '',
        organizer: '',
        organizerId: '',
        ticketType: '',
        ticketRate: '',
        targetAudience: '',
        speakerBios: '',
        socialMediaLinks: '',
        agenda: '',
        eventTags: '',
        venue: '',
        availableTickets: '',
        promotionalItems: null // changed from string to null for file
    });
    const [updated,setUpdated]=useState(false)
    useEffect(() => {
        if (event) {
            setEventData(event);
        }
    }, [event]);
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEventData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };



    const handleFileChange = (e) => {
        const file = e.target.files[0]; // Get the first file selected by the user
        setEventData(prevData => ({
            ...prevData,
            promotionalItems: file // Set the file object as the value of promotionalItems
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(eventData);
        if (sessionStorage.getItem('type') === 'organizer') {
            try {
                console.log(eventData)
                const response = await axios.put(`http://127.0.0.1:5000/events/${eventData._id}`, eventData);
                console.log(response)
                setUpdated(true)
            } catch (error) {
                console.error("Error posting event:", error);
            }
        } else {
            alert("Unauthorized");
        }
    };

    const handleVenueButtonClick = (isVenue, e) => {
        e.preventDefault();
        setShowVenueInput(isVenue);
    };
    const handleAddressSelect = (coords) => {
        setEventData(prevData => ({
            ...prevData,
            venue: coords.name
        }));
    };

    return (
        <div className="container-fluid m-0 p-0" style={{ fontFamily: "Rubik" }}>
            <form onSubmit={handleSubmit} className='p-0 m-0 m-auto'>
                <div className="row p-0 m-0 px-3 m-auto">
                    <div className="col p-0 m-2 p-5 bg-event">
                        <div className="p-0 m-0">
                            <h3>Basic Info</h3>
                            <p className=''>Provide the name of your event. Include specific details that emphasize its unique aspects and why their presence would be valuable.</p>
                        </div>
                        <div className="mb-3 p-0 m-0 ">
                            <label className="form-label">Title:</label>
                            <input type="text" className="form-control login-form-control " name="title" value={eventData.title} onChange={handleInputChange} required />
                        </div>
                        <div className="mb-3 p-0 m-0 pe-2">
                            <label className="form-label">Organizer Details:</label>
                            <input type="text" className="form-control login-form-control" name="organizer" value={eventData.organizer} onChange={handleInputChange} />
                        </div>
                        <div className="mb-3 p-0 m-0">
                            <label className="form-label">Event Tags:</label>
                            <input type="text" className="form-control login-form-control" name="eventTags" value={eventData.eventTags} onChange={handleInputChange} />
                        </div>
                        <div className=" mb-3 p-0 m-0">
                            <label className="form-label">Description:</label>
                            <textarea className="form-control login-form-control" name="description" value={eventData.description} onChange={handleInputChange} required />
                        </div>
                        <div className="col p-0 m-0">
                            <label className="form-label">Event</label>
                            <select id="eventType" name="type" className="form-control login-form-control" value={eventData.type} onChange={handleInputChange} required>
                                <option value="">Select Event Type</option>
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

                    <div className="col p-0 m-2 px-5 bg-event">
                        <h3>Time</h3>
                        <p className=''>
                            Inform attendees of the events commencement and conclusion to assist them in planning their attendance accordingly.</p>
                        <div className="my-3">
                            <label className="form-label ">Start Date and Time:</label>
                            <input type="datetime-local" className="form-control login-form-control" name="startDate" value={eventData.startDate} onChange={handleInputChange} required />
                        </div>
                        <div className="my-3">
                            <label className="form-label">End Date:</label>
                            <input type="datetime-local" className="form-control login-form-control" name="endDate" value={eventData.endDate} onChange={handleInputChange} required />
                        </div>
                        <div className="my-3 py-2">
                            <h3>Venue</h3>
                            <p>Help people in the area discover your event and let attendees know where to show up.</p>
                            <div className="p-0 m-0">
                                <div className="row ">
                                    <div className="col-2">
                                        <button className={`btn ${showVenueInput === true ? 'btn-venue-selected' : 'btn-venue'}`} onClick={(e) => handleVenueButtonClick(true, e)}>Venue</button>
                                    </div>
                                    <div className="col-2">
                                        <button className={`btn ${showVenueInput === false ? 'btn-venue-selected' : 'btn-venue'}`} onClick={(e) => handleVenueButtonClick(false, e)}>Online</button>
                                    </div>
                                </div>
                                {showVenueInput ? (
                                    <div className="py-4">
                                        <label className="form-label">Location</label>

                                        <AddressSearchBar onAddressSelect={handleAddressSelect} selected={eventData.venue} />
                                    </div>
                                ) : (
                                    <div className="py-4">
                                        <label className="form-label">Online events have unique event pages
                                            where you can add links to livestreams and more
                                        </label>
                                        <input
                                            placeholder='Platform'
                                            type="text"
                                            className="form-control login-form-control py-3"
                                            name="venue"
                                            value={eventData.venue}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                )}
                            </div>

                        </div>
                    </div>
                </div>

                <div className={`row p-0 m-0 px-3 m-auto  ${eventData.type !== "" ? '' : 'd-none'}`}>
                    <div className="row p-0 m-2 p-5 bg-event">
                        <div className={`mb-3 p-0 m-0 ${eventData.type === "1" ? '' : 'd-none'}`} >
                            <label className="form-label">About The Speaker:</label>
                            <textarea className="form-control login-form-control" name="speakerBios" value={eventData.speakerBios} onChange={handleInputChange} />
                        </div>
                        <div className={`mb-3 p-0 m-0 ${eventData.type === "1" ? '' : 'd-none'}`}>
                            <label className="form-label">Agenda:</label>
                            <textarea className="form-control login-form-control" name="agenda" value={eventData.agenda} onChange={handleInputChange} />
                        </div>
                        <div className="col mb-3 p-0 m-0 pe-2">
                            <div className="row">
                                <div className="col">
                                    <label className="form-label">Ticket Type:</label>
                                    <select id="ticketType" name="ticketType" className="form-control login-form-control" value={eventData.ticketType} onChange={handleInputChange} required>
                                        <option value="">Select Ticket Type</option>
                                        <option value="paid">Paid</option>
                                        <option value="free">Free</option>
                                    </select>
                                </div>
                                <div className="col">
                                    <label className="form-label">Available Slots:</label>

                                    <input id='availableTickets' type="number" className="form-control login-form-control" name="availableTickets" value={eventData.availableTickets} onChange={handleInputChange} required />

                                </div>
                            </div>


                        </div>
                        {eventData.ticketType === 'paid' && (<div className="col mb-3 p-0 m-0">
                            <label className="form-label" >Ticket Rate</label>
                            <input id='ticketRate' type="text" className="form-control login-form-control" name="ticketRate" value={eventData.ticketRate} onChange={handleInputChange} />
                        </div>)}
                        <div className="mb-3 p-0 m-0">
                            <label className="form-label">Social Media Links:</label>
                            <input type="text" className="form-control login-form-control" name="socialMediaLinks" value={eventData.socialMediaLinks} onChange={handleInputChange} />
                        </div>

                        <div className="mb-1 p-0 m-0">
                            <label className="form-label">Promotional Items:</label>
                            <input type="file" className="form-control login-form-control" name="promotionalItems" onChange={handleFileChange} />
                        </div>
                    </div>
                </div>


                {eventData.ticketType != '' && (
                    <>
                        {updated===true&&(<div className="alert alert-success mx-5" role="alert">
                            Event Updated Successfully
                        </div>)}
                        <nav className='navbar navbar-expand-lg navbar-light bg-white  d-flex flex-row justify-content-end '>
                            <div className=" row  p-0 m-0 py-2  mx-5">
                                <button type="submit" className=" btn btn-submit px-3 py-3 m-0">Update</button>
                            </div>
                        </nav>
                    </>
                )}
            </form>
        </div>
    );
};

export default UpdateEvents;
