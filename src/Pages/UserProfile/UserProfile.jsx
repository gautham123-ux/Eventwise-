import axios from 'axios';
import { useEffect, useState } from 'react';
import { Nav } from '../../Components/Nav';
import './UserProfile.css'

const UserProfile = () => {
    const [bookings, setBookings] = useState([]);
    const [review, setReview] = useState('');
    const [rating, setRating] = useState(0);
    const [addReviewSuccess, setAddReviewSuccess] = useState(false)

    useEffect(() => {
        getBookings();
    }, []);

    useEffect(() => {
        const timerId = setTimeout(() => {
            setAddReviewSuccess(false);
        }, 5000);
        return () => clearTimeout(timerId);
    }, [addReviewSuccess]);

    const getBookings = async () => {
        try {
            const response = await axios.get(`http://127.0.0.1:5000/getbookings/${sessionStorage.getItem('user_id')}`);
            setBookings(response.data.bookings);
        } catch (error) {
            console.error("Error fetching bookings:", error);
        }
    }

    const handleReviewSubmit = async (bookingId) => {
        if (!review && rating === 0) {
            console.error("Please provide either a review or a rating.");
            alert("Please provide either a review or a rating.")
            return;
        }
        try {
            await axios.post(`http://127.0.0.1:5000/addratings/${bookingId}`, {
                review,
                rating
            });
            setAddReviewSuccess(true);
            setRating(0);
            setReview('');
            getBookings(); 
        } catch (error) {
            console.error("Error posting review:", error);
        }
    }
    const handleRatingClick = (value) => {
        setRating(value);
    };

    return (
        <div className='container-fluid m-0 p-0' style={{ fontFamily: "Rubik", backgroundColor: "", minHeight: '100vh' }}>
            <Nav />
            <div className='pt-5'>
                <div className='pt-5 mx-5 p-3'>
                    {addReviewSuccess && (<div className=" my-3 alert alert-success" role="alert">
                        Review submitted successfully!
                    </div>)}
                    <h2>Your Previous Bookings</h2>
                    {bookings.length === 0 ? (
                        <h2>No Bookings made yet!</h2>
                    ) : (
                        bookings.map(booking => (
                            <div className='card m-3 p-3' key={booking._id}>
                                <div className='card-body'>
                                    <div className="row">
                                        <div className="col-8">
                                            <p className='card-text' style={{fontSize:'16px'}}>  <strong>{booking.event_details.event_name}</strong></p>
                                            <p className='card-text'><strong>Event Time:</strong> {new Date(booking.event_details.event_time).toLocaleString()}</p>
                                            <p className='card-text'><strong>Number of Tickets:</strong> {booking.num_tickets}</p>
                                            <p className='card-text'><strong>Venue:</strong> {booking.event_details.venue || 'Not specified'}</p>
                                        </div>
                                        <div className='col-4 m-auto text-center'>
                                            <div className="row ">
                                                <textarea
                                                    className='review-form-control'
                                                    placeholder="Write your review..."
                                                    value={review}
                                                    onChange={(e) => setReview(e.target.value)}
                                                />
                                                <div className='text-start mb-3'>
                                                    {[1, 2, 3, 4, 5].map((value) => (
                                                        <span
                                                            key={value}
                                                            className={`ratings ${value <= rating ? 'highlighted' : ''}`}
                                                            onClick={() => handleRatingClick(value)}
                                                        >
                                                            ★
                                                        </span>
                                                    ))}
                                                    {rating === 0 && <p>Please select a rating.</p>}
                                                </div>
                                            </div>
                                            <button className=" btn btn-primary btn-review" onClick={() => handleReviewSubmit(booking.events_id)}>Add Review</button>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default UserProfile;
