import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios'; // Import Axios
import "./Signup.css";

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        gender: '',
        username: "",
        dob: '',
        password: "",
        role: ""
    });
    const [showAlert, setShowAlert] = useState(false); // Add state for showing alert
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignup = async () => {
        try {
            const response = await axios.post("http://127.0.0.1:5000/register", formData);
            if (response.status === 201) {
                setShowAlert(true);
                setTimeout(() => {
                    navigate("/");
                }, 3000);
            } else {
                console.error("Signup failed");
            }
        } catch (error) {
            console.error("Error during signup:", error);
        }
    };

    return (
        <div className="container-fluid row signup m-auto m-0 p-0">
            <div className="col-lg-7 px-5   m-auto">
                {showAlert && (
                    <div className="alert alert-success alert-dismissible fade show" role="alert">
                        <strong>Congrats!</strong> You have been successfully registered. Redirecting to home page...
                        <button type="button" className="btn-close" onClick={() => setShowAlert(false)} aria-label="Close"></button>
                    </div>
                )}
                <form className="signup-form px-5 py-5">
                    <h2 className="signup-heading pb-2">Signup</h2>
                    <div className="form-group mt-1 py-2 mb-3">
                        <input
                            placeholder="Name"
                            type="text"
                            id="name"
                            name="name"
                            className="form-control input-field py-3 px-4 login-form-control"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="row m-0 p-0">
                        <div className=" col form-group mt-1 py-2 mb-3 m-0 p-0 pe-2">
                            <select
                                id="gender"
                                name="gender"
                                className="form-control input-field py-3 px-4 login-form-control"
                                value={formData.gender}
                                onChange={handleChange}
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div className=" col form-group mt-1 py-2 mb-3 m-0 p-0">
                            {/* <label htmlFor="dob" className="form-label">Date of Birth</label> */}
                            <input
                                placeholder="Date Of birth"
                                type="date"
                                id="dob"
                                name="dob"
                                className="form-control input-field py-3 px-4 login-form-control"
                                value={formData.dob}
                                onChange={handleChange}
                            />
                        </div>
                    </div>




                    <div className="form-group my-1 py-2">
                        <input
                            placeholder="Email address"
                            type="email"
                            id="email"
                            name="username" // Changed from 'email' to 'username'
                            className="form-control input-field py-3 px-4 login-form-control"
                            value={formData.username}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group mt-1 py-2 mb-3">
                        <input
                            placeholder="Password"
                            type="password"
                            id="password"
                            name="password"
                            className="form-control input-field py-3 px-4 login-form-control"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group mt-1 py-2 mb-3">
                        <select
                            placeholder="Role"
                            id="role"
                            name="role"
                            className="form-control input-field py-3 px-4 login-form-control"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="">Select Role</option>
                            <option value="user">User</option>
                            <option value="organizer">Organizer</option>
                        </select>
                    </div>
                    <button type="button" className="btn btn-login py-3" onClick={handleSignup}>
                        Sign up
                    </button>
                </form>
            </div>
            <div className="col-lg-5 col-md-4 col-sm-0 col-sm-none login-img m-0 p-0">
                <div className="blur"></div>
            </div>
        </div>
    );
};

export default Signup;
