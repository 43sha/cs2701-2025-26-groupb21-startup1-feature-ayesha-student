import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

const LoginPage = () => {

    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [status, setStatus] = React.useState(""); // tells if there was an error or not

    const validateForm = (formData) => {
        let mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

        if ((formData.email.length === 0) || (formData.password.length === 0)){
            alert("Please fill in both email and password.");
            return false;
        } else if (!formData.email.match(mailformat)){
            alert("Invalid e-mail address. Please enter your e-mail again.");
            return false;
        }  else {
            return true;
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const formData = {
            email: email.trim(),
            password: password.trim()
        };

        if (validateForm(formData)) {

            const userRole = 'student'; //placeholder

            let formText = "Login successful for: " + formData.email + "\n";
            setStatus(formText);
            console.log(formText);


            if (uderRole === 'student') {
                Navigate('/StudentDshbard');
            }
            else if (userRole === 'sponsor') {
                Navigate('/SponsorDashboard');
            }
                else if (userRole === 'admin') {
                    Navigate('/AdminDashboard');
            }

                 setEmail("");
                 setPassword("");
        }
    };

    return (
        <form className="Login-form" onSubmit={handleSubmit}>

            <h2>Login</h2>
            <br></br>

            <label className="textInput" htmlFor="email">Email:</label>
            <input 
                type="email" 
                id="email" 
                name="email"
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />
            <label className="textInput" htmlFor="password">Password:</label>
            <input 
                type="password"
                id="password"
                name="password"
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <br /><br />

            <button type="submit" id="loginButton">Login</button>
            <br></br>

            {status && (
                <p style={{ whiteSpace: 'pre', marginTop: '15px'}}>
                    {status}
                </p>
            )}
            <p>Don't have an account?
                <Link to ="/Registration">Register here</Link>
            </p>        
        </form>
    );
    
    
    
    };


export default LoginPage;