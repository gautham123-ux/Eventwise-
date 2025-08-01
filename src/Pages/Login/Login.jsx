import { useNavigate } from "react-router-dom";
import "./login.css";
import { useState } from "react";
import axios from "axios";

const Login = () => {
    const [errorLogin, setErrorLogin] = useState('');

    const [formData, setFormData] = useState({
        username: "",
        password: "",
        role: "user"
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrorLogin(''); // Clear error message on input change
    };

    const handleLogin = async () => {
        try {
            const response = await axios.post("http://127.0.0.1:5000/login", formData);
            if (response.status === 200) {
                const user_type = response.data.role;

                if (user_type === "organizer") {
                    sessionStorage.setItem('user', response.data.username);
                    sessionStorage.setItem('type', response.data.role);
                    sessionStorage.setItem('user_id', response.data.userid);
                    navigate("/organiser/home");
                } else if (user_type === "user") {
                    sessionStorage.setItem('user', response.data.username);
                    sessionStorage.setItem('type', response.data.role);
                    sessionStorage.setItem('user_id', response.data.userid);
                    navigate("/user/events");
                }
            } else {
                setErrorLogin("Invalid Login Credentials");
                console.error("Login failed");
            }
        } catch (error) {
            setErrorLogin("Invalid Login Credentials");
            console.error("Error during login:", error);
        }
    };

    return (
        <div className="container-fluid m-auto row login m-0 p-0">
            <div className="col-6 m-auto px-5">
                <form className="login-form px-5 py-5">
                    <h2 className="login-heading pb-4">Log in</h2>
                    <div className="form-group my-1">
                        <input placeholder="Email address" type="text" id="username" name="username" className="form-control input-field py-3 login-form-control" onChange={handleChange} />
                    </div>
                    <div className="form-group my-1 py-3">
                        <input placeholder="Password" type="password" id="password" name="password" className="form-control input-field py-3 login-form-control" autoComplete="" onChange={handleChange} />
                    </div>
                    <div className="form-group mt-1">
                        <select id="userType" name="role" className="form-control input-field py-3 login-form-control" onChange={handleChange}>
                            <option value="user">User</option>
                            <option value="organizer">Organizer</option>
                        </select>
                    </div>
                    <div className="text-center">
                        <p style={{ fontSize: '10px', color: 'red', fontWeight: '300' }}>{errorLogin}</p>
                    </div>
                    <button type="button" className="btn btn-login py-3" onClick={handleLogin}>
                        Login
                    </button>
                    <div className="ps-1 m-0 p-0 text-center pt-2">
                        <a href="/signup" style={{ fontSize: '10px', fontWeight: '500', color: 'gray' }}>Not Registered Yet?</a>
                    </div>
                </form>
            </div>
            <div className="col-6 login-img m-0 p-0">
                <div className="blur "></div>
            </div>
        </div>
    );
}

export default Login;
