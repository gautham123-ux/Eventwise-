import { useEffect, useState } from 'react';
import './RegEvent.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Nav } from '../../Components/Nav';
import AddressSearchBar from './AddressSearch';
import { Calendar, Clock, Grid, Map, MapPin, Tag, Trello } from 'react-feather';

const RegisterEvents = () => {
    const [formElements, setFormElements] = useState([]);
    const [selectedElementType, setSelectedElementType] = useState('');
    const [formQuestion, setFormQuestion] = useState('')
    const [selectOptions, setSelectOptions] = useState([])
    const navigate = useNavigate();
    const [showVenueInput, setShowVenueInput] = useState(true);
    const [eventData, setEventData] = useState({
        title: '',
        type: '',
        description: '',
        startDate: '',
        endDate: '',
        organizer: '',
        organizerId: sessionStorage.getItem('user_id'),
        ticketType: '',
        ticketRate: '',
        targetAudience: '',
        speakerBios: '',
        socialMediaLinks: '',
        agenda: '',
        eventTags: '',
        venue: '',
        availableTickets: '',
        tailoredQn: '',
        promotionalItems: null // changed from string to null for file

    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEventData(prevData => ({
            ...prevData,
            [name]: value
        }));
        console.log("Saved")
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
                // console.log({
                //     ...eventData,
                //     tailoredQn: formElements
                // });
                const response = await axios.post("http://127.0.0.1:5000/events", {
                    ...eventData,
                    tailoredQn: formElements
                });
                navigate('/organiser/home')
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

    const handleOptions = (value) => {
        const optionsArray = value.split(',').map(option => option.trim());
        setSelectOptions(optionsArray); // Update the selectOptions state with the array of options
    };

    const addElement = () => {
        let newElement;
        switch (selectedElementType) {
            case 'text':
                newElement = { type: 'text', label: formQuestion };
                break;
            case 'select':
                newElement = { type: 'select', label: formQuestion, options: selectOptions };
                break;
            case 'checkbox':
                newElement = { type: 'checkbox', label: formQuestion, options: selectOptions };
                break;
            case 'radio':
                newElement = { type: 'radio', label: formQuestion, options: selectOptions };
                break;
            // Add cases for other element types as needed
            default:
                return;
        }
        setFormElements(prevState => [...prevState, newElement]);
        setFormQuestion('')
        setSelectedElementType('')

    };

    // useEffect(() => {
    //     console.log(formElements)
    //     console.log({
    //         ...eventData,
    //         tailoredQn: formElements
    //     });
    // }, [formElements])

    return (
        <div className="container-fluid m-0 p-0" style={{ fontFamily: "Rubik", backgroundColor: "#f4f4f4" }}>
            <Nav />

            <form onSubmit={handleSubmit} className='p-0 m-0 mt-5 py-5 m-auto ' style={{ width: '70%' }}>

                <div className="row p-0 m-0 mx-5 p-5 bg-event m-auto mt-4 "  >
                    <div className="row m-0 p-0">
                        <div className="col-1 m-0 p-0 d-flex justify-content-center align-items-center">
                            <Tag size={30} />
                        </div>
                        <h3 className='col m-0 p-0'>  Basic Info</h3>
                        <p className='ps-5 mx-4'>Provide the name of your event. Include specific details that emphasize its unique aspects and why their presence would be valuable.</p>
                    </div>

                    <div className="mb-3 p-0 m-0 px-5 ms-4 ">
                        <label className="form-label">Title:</label>
                        <input type="text" className="form-control login-form-control " name="title" value={eventData.title} onChange={handleInputChange} required />
                    </div>
                    <div className="mb-3 p-0 m-0  px-5 ms-4">
                        <label className="form-label">Organizer Details:</label>
                        <input type="text" className="form-control login-form-control" name="organizer" value={eventData.organizer} onChange={handleInputChange} />
                    </div>
                    <div className="mb-3 p-0 m-0 px-5 ms-4">
                        <label className="form-label">Event Tags:</label>
                        <input type="text" className="form-control login-form-control" name="eventTags" value={eventData.eventTags} onChange={handleInputChange} />
                    </div>
                    <div className=" mb-3 p-0 m-0 px-5 ms-4">
                        <label className="form-label">Description:</label>
                        <textarea className="form-control login-form-control" name="description" value={eventData.description} onChange={handleInputChange} required />
                    </div>
                    <div className="col p-0 m-0 px-5 ms-4">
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

                <div className="row p-0 m-0 mx-5 my-5 p-5 bg-event" >
                    <div className="row m-0 p-0">
                        <div className="col-1 m-0 p-0 d-flex justify-content-center align-items-center">
                            <Calendar size={30} />
                        </div>

                        <h3 className='col m-0 p-0'>  Time</h3>
                        <p className='ps-5 ms-4'>
                            Inform attendees of the events commencement and conclusion to assist them in planning their attendance accordingly.</p>
                    </div>

                    <div className="my-3 ps-5 ms-4">
                        <label className="form-label ">Start Date and Time:</label>
                        <input type="datetime-local" className="form-control login-form-control" name="startDate" value={eventData.startDate} onChange={handleInputChange} required />
                    </div>
                    <div className="my-3 ps-5 ms-4">
                        <label className="form-label">End Date:</label>
                        <input type="datetime-local" className="form-control login-form-control" name="endDate" value={eventData.endDate} onChange={handleInputChange} required />
                    </div>
                    <div className="my-3 py-2">
                        <div className="row m-0 p-0">
                            <div className="col-1 m-0 p-0 d-flex justify-content-center align-items-center">
                                <MapPin size={30} />
                            </div>

                            <h3 className='col m-0 p-0'>  Venue</h3>
                            <p className='ps-5 ms-4'>Help people in the area discover your event and let attendees know where to show up.</p>

                        </div>
                        <div className="p-0 m-0 ps-5 ms-4">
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
                                    <AddressSearchBar onAddressSelect={handleAddressSelect} />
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

                <div className={`row p-0 m-0 mx-5 mt-3 mb-5 p-5  bg-event ${eventData.type !== "" ? '' : 'd-none'}`}>
                    < div className="row m-0 p-0">
                        <div className="col-1 m-0 p-0 d-flex justify-content-center align-items-center">
                            <Trello size={38} />
                        </div>

                        <h3 className='col m-0 p-0'>  Ticket Details</h3>
                    </div>
                    <div className={`mb-3 p-0 m-0  ${eventData.type === "Conference" ? '' : 'd-none'}`} >
                        <label className="form-label">About The Speaker:</label>
                        <textarea className="form-control login-form-control" name="speakerBios" value={eventData.speakerBios} onChange={handleInputChange} />
                    </div>
                    <div className={`mb-3 p-0 m-0 ${eventData.type === "Conference" ? '' : 'd-none'}`}>
                        <label className="form-label">Agenda:</label>
                        <textarea className="form-control login-form-control" name="agenda" value={eventData.agenda} onChange={handleInputChange} />
                    </div>
                    <div className="col mb-3 p-0 m-0 pe-2">
                        <div className="row m-0 p-0">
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
                    <div className="mb-3 p-0 m-0">
                        <label className="form-label">Promotional Items:</label>
                        <input type="file" className="form-control login-form-control" name="promotionalItems" onChange={handleFileChange} />
                    </div>







                </div>
                {/* form builder */}

                <div className='row p-0 m-0 mx-5 my-5 p-5 bg-event'>
                    <div className="row m-0 p-0">
                        <div className="col-1 m-0 p-0 d-flex justify-content-center align-items-center">
                            <Grid size={30} />
                        </div>

                        <h3 className='col m-0 p-0'>  Customize  Registration Experience with Tailored Questions</h3>
                    </div>


                    <div className="row p-0 m-0 py-5 px-5 ms-4  ">
                        <div className="col">
                            <input className="form-control login-form-control col"
                                type="text"
                                value={formQuestion}
                                placeholder="Type your question"
                                onChange={(e) => setFormQuestion(e.target.value)} />

                        </div>
                        <div className="col-2">

                            <select className="form-select" value={selectedElementType} onChange={(e) => setSelectedElementType(e.target.value)}>
                                <option value="" selected>Select Element Type</option>
                                <option value="text">Text Input</option>
                                <option value="select">Select Field</option>
                                <option value="checkbox">Checkbox</option>
                                <option value="radio">Radio</option>
                                {/* Add options for other element types */}
                            </select>


                        </div>

                        {selectedElementType !== 'text' && selectedElementType !== '' && (
                            <div className='col-4'>
                                <input
                                    className="form-control login-form-control"
                                    type="text"
                                    value={selectOptions.join(',')} // Join the options array into a string with commas
                                    onChange={(e) => handleOptions(e.target.value)} // Call handleOptions function with input value
                                    placeholder="Enter options, separated by commas"
                                />
                            </div>
                        )}

                        <div className="col-2 m-0 p-0">
                            <button type='button' className='btn btn-submit px-3 py-2 m-0 col' onClick={addElement}>Add Element</button>
                        </div>
                    </div>

                    <div className='px-5 ms-4 '>
                        {formElements.map((element, index) => (
                            <div className='py-2 row d-flex flex-row justify-content-center' key={index} >
                                <label className="form-label">{element.label}</label>
                                {element.type === 'select' ? (
                                    <select className="form-select">
                                        {element.options.map((option, i) => (
                                            <option key={i}>{option}</option>
                                        ))}
                                    </select>
                                ) : element.type === 'text' ? (
                                    <input type="text" />
                                ) : element.type === 'checkbox' ? (
                                    element.options.map((option, i) => (
                                        <div key={i}>
                                            <input className="form-check-input" type="checkbox" id={`${element.label}_${i}`} name={element.label} value={option} />
                                            <label className="form-check-label" htmlFor={`${element.label}_${i}`}>{option}</label>

                                        </div>
                                    ))
                                ) : element.type === 'radio' ? (
                                    element.options.map((option, i) => (
                                        <div key={i}>
                                            <input className="form-label" type="radio" id={`${element.label}_${i}`} name={element.label} value={option} />
                                            <label htmlFor={`${element.label}_${i}`}>{option}</label>
                                        </div>
                                    ))
                                ) : element.type === 'file' ? (
                                    <input type="file" />
                                ) : (
                                    <input type={element.type} placeholder={element.label} />
                                )}
                            </div>
                        ))}

                    </div>
                </div>

                {eventData.ticketType != '' && (
                    <nav className='navbar navbar-expand-lg navbar-light bg-white fixed-bottom d-flex flex-row justify-content-end px-5'>
                        <div className=" row  p-0 m-0 py-2  mx-5">
                            <button type="submit" className=" btn btn-submit px-3 py-3 m-0">Save & Continue</button>
                        </div>
                    </nav>)}

            </form>
        </div>
    );
};

export default RegisterEvents;
