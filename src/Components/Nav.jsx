import { useState, useEffect } from 'react';
import './Nav.css'
import { useNavigate } from 'react-router-dom';
import { Command, Globe, MapPin, Search } from 'react-feather';
import axios from 'axios';

export const Nav = () => {
    // State to store the picked location
    const [pickedLocation, setPickedLocation] = useState(sessionStorage.getItem('city') || '');
    const navigate = useNavigate();

    // useEffect to fetch the user's current location and get the closest city name
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                position => {
                    const { latitude, longitude } = position.coords;
                    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`)
                        .then(response => response.json())
                        .then(data => {
                            if (data.address && data.address.city) {
                                setPickedLocation(data.address.city);
                            } else if (data.address && data.address.town) {
                                setPickedLocation(data.address.town);
                            } else if (data.address && data.address.village) {
                                setPickedLocation(data.address.village);
                            } else {
                                setPickedLocation(data.display_name);
                            }
                        })
                        .catch(error => {
                            console.error('Error getting city name:', error);
                        });
                },
                error => {
                    console.error('Error getting user location:', error);
                }
            );
        } else {
            console.error('Geolocation is not supported by this browser.');
        }
    }, []);
    useEffect(() => {
        sessionStorage.setItem('city', pickedLocation)

    }, [pickedLocation])
    const handleLogout = () => {
        // Clear the sessionStorage item named 'user'
        sessionStorage.removeItem('user');
        sessionStorage.removeItem('type');
        sessionStorage.removeItem('user_id');
        sessionStorage.removeItem('sessionCookie');
        const response = axios.post("http://127.0.0.1:5000/logout")
        console.log(response)
        navigate('/');
    }
    const handleCreate = () => {
        if (sessionStorage.getItem('type') === 'organizer') {
            navigate('/organiser/create')
        }
        else
            navigate('/login')

    }

    return (
        <>
            <nav className=" nav navbar navbar-expand-lg navbar-light py-3 m-0 fixed-top ">
                <div className="container-fluid">
                    <a className="navbar-brand ms-2" href='/' style={{ color: 'tomato', fontWeight: '600' }}> <Command />  <span className='ps-1'>EventWise</span></a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className='nav-item me-4'>
                                <form className="d-flex align-items-center search px-4 py-2">
                                    <label htmlFor="search" className="p-0 m-0">
                                        <Search size={16} />
                                    </label>
                                    <input className="form-control search-inp " type="search" placeholder="Search" aria-label="Search" /> <span className=''> | </span>
                                    <button type="button" className="nav-link nav-loc btn-location " data-bs-toggle="modal" data-bs-target="#locationModal">
                                        <MapPin size={18} fill='black' stroke='white' /> <span className=''>{pickedLocation ? pickedLocation : "Pick Location"}</span>
                                    </button>
                                </form>
                            </li>

                            {sessionStorage.getItem('type') !== 'organizer' && (<li className="nav-item">
                                <p className='nav-link  my-2 px-3' onClick={() => { navigate('/user/events') }}> <Globe size={18} /><span className='ps-2'>Find Events</span></p>
                            </li>)}


                            {sessionStorage.getItem('type') !== 'user' && (<li className="nav-item">
                                <p className='nav-link me-2 my-2 px-3' onClick={handleCreate}>Create Events</p>
                            </li>)}


                            {sessionStorage.getItem('user') === null ? (

                                <>
                                    <li className="nav-item">
                                        <p className='nav-link me-2 my-2 px-4' onClick={() => { navigate('/login') }}>Login</p>
                                    </li>
                                    <li className="nav-item">
                                        <p className='nav-link signupp me-2 my-2 px-4' onClick={() => { navigate('/signup') }}>SignUp</p>
                                    </li>
                                </>

                            ) :
                                <>
                                    <li className="nav-item" >
                                        {sessionStorage.getItem("type") === 'user'
                                            ?
                                            (<p className='nav-link me-2 my-2' onClick={() => { navigate('/userprofile') }}><img className='ms-2' src={`https://ui-avatars.com/api/?name=${sessionStorage.getItem('user')}`} alt="" width={20} style={{ borderRadius: '50%' }}></img>
                                                <span className='ps-1'>{sessionStorage.getItem('user')}</span></p>)
                                            :
                                            (<p className='nav-link me-2 my-2' onClick={() => { navigate('/organiser/home') }}><img className='ms-2' src={`https://ui-avatars.com/api/?name=${sessionStorage.getItem('user')}`} alt="" width={20} style={{ borderRadius: '50%' }}></img>
                                                <span className='ps-1'>{sessionStorage.getItem('user')}</span></p>)
                                            }
                                    </li>
                                    <li className="nav-item">
                                        <p className='nav-link me-2 my-2 px-4 signupp' onClick={handleLogout}>  Logout</p>
                                    </li>
                                </>

                            }
                        </ul>

                    </div>
                </div>
            </nav>

            <div className="modal fade" id="locationModal" tabIndex="-1" aria-labelledby="locationModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="locationModalLabel">Pick Another Location</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body row">
                            {/* Replace the input below with your location picker */}
                            <div className="col-9">
                                <input type="text" className="form-control" placeholder="Enter Location" onChange={(e) => setPickedLocation(e.target.value)} />

                            </div>
                            <div className="col-3">
                                <button type="button" className="btn cartbtn" data-bs-dismiss="modal" aria-label="Close" style={{ width: '100%' }}> Set Pin</button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
