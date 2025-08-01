import { useEffect, useState } from 'react';
import axios from 'axios';
import { Nav } from '../../Components/Nav';
import { Edit2 } from 'react-feather';
import UpdateEvents from './UpdateEvent';

const OrganiserHome = () => {
  const [eventData, setEventData] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:5000/get_event_by_organizer/${sessionStorage.getItem('user_id')}`);
        setEventData(response.data.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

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
  


  return (
    <>
      <div className='container-fluid' style={{ fontFamily: "Rubik", backgroundColor: "", minHeight: '100vh' }}>
        <Nav />
        <div className="row  pt-5">
          <div className="pt-3">
            <div className="pt-5">
            <h2>Your Events,</h2>

              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 px-2 py-3">
                {eventData.map(event => (
                  <div className="col" key={event._id}>
                    <div className="card card-event">
                      <div className="card-body m-0 p-0">
                        <div className="event-image m-auto justify-content-center">
                          <p className={`px-3 py-1 m-2 ${event.eventStatus !== "Open" && "closed"}`}>{event.eventStatus}</p>
                          <img src="https://via.placeholder.com/1080x480" className="image-event" alt={`Event: ${event.title}`} />
                        </div>
                        <div className="event-info px-2 py-3 m-0">
                          <h4 className='text'>{event.title}</h4>
                          <p className='text pb-1' style={{ fontWeight: '500' }}>{formatDateTime(event.startDate)}</p>
                          <p className='text pb-1'>{event.venue}</p>
                          <p className='text pb-1' style={{ fontWeight: '500', 'color': '#252525', opacity: '0.9' }}><img className='me-1' src={`https://ui-avatars.com/api/?name=${event.organizer}`} alt="" width={20} style={{ borderRadius: '50%' }} /> {event.organizer}</p>
                          <div className="row d-flex flex-row justify-content-start p-0 m-0 pb-1">
                            <p className=' col text p-0 my-0 ms-3' style={{ fontWeight: '500', 'color': '#252525' }}>{event.ticketType === 'paid' ? (<span>{event.ticketRate} $</span>) : (<span>Free</span>)}</p>
                          </div>
                          <button className="btn btn-sm cartbtn position-absolute bottom-0 end-0 m-3 px-2"
                            data-bs-target="#exampleModalToggle"
                            data-bs-toggle="modal"
                            onClick={() => { setSelectedEvent(event) }}
                            style={{ borderRadius: '20px' }}>
                            <Edit2 size={14} /> <span className='ps-1'> Update</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="exampleModalToggle" aria-hidden="true" aria-labelledby="exampleModalToggleLabel" tabIndex="-1" style={{ fontFamily: "Rubik" }}>
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-xl">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalToggleLabel">
                Update Event Status:
                <select className=' mx-2 login-form-control p-2' value={selectedEvent?.eventStatus} onChange={(e) => setSelectedEvent({ ...selectedEvent, eventStatus: e.target.value })}>
                  <option value={selectedEvent?.eventStatus}>{selectedEvent?.eventStatus}</option>
                  {selectedEvent?.eventStatus === 'Open' ?
                    (<option value="Closed">Closed</option>) :
                    (<option value="Open">Open</option>)}
                </select>
              </h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body p-0 m-0">
              <UpdateEvents event={selectedEvent} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrganiserHome;
