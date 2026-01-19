import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../App.css'; 

const LoginPage = () => {
    
    const navigate = useNavigate();
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [status, setStatus] = React.useState(""); 

    // --- Validation Logic ---
    const validateForm = (formData) => {
        let mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

        if ((formData.email.length === 0) || (formData.password.length === 0)){
            alert("Please fill in both email and password.");
            return false;
        } else if (!formData.email.match(mailformat)){
            alert("Invalid e-mail address. Please enter your e-mail again.");
            return false;
        } else {
            return true;
        }
    };

    // --- MAIN FORM SUBMISSION (Modified to handle all roles) ---
    const handleSubmit = async (event) => {
        event.preventDefault();

        const formData = {
            email: email.trim(),
            password: password.trim()
        };

        if (validateForm(formData)) {

            let destination = '';

            // Determine role based on the entered email
            if (formData.email.toLocaleLowerCase() === 'student@test.com') {
                destination = '/StudentDashboard';
            } else if (formData.email.toLocaleLowerCase() === 'sponsor@test.com') {
                destination = '/Dashboard';
            } else if (formData.email.toLocaleLowerCase() === 'admin@test.com') {
                destination = '/AdminDashboard';
            } else {
                alert("Unknown user for test environment. Use student@test.com, sponsor@test.com, or admin@test.com.");
                return; 
            }

            navigate(destination);

            setEmail("");
            setPassword("");
        }
    };

    // --- Test Login Function (for the buttons) ---
    const handleTestLogin = (role) => {
        let testEmail = '';
        let destination = '';

        //Set the email and destination based on each role
        if (role === 'sponsor') {
            testEmail = 'sponsor@test.com';
            destination = '/Dashboard';
        } else if (role === 'student') {
            testEmail = 'student@test.com';
            destination = '/StudentDashboard';
        } else if (role == 'admin'){
            testEmail = 'admin@test.com';
            destination = '/AdminDashboard';
        }

        setEmail(testEmail);
        setPassword('testpass');

        navigate(destination);
    };

    return (
        <form className="Login-form" onSubmit={handleSubmit}>

            <h2>Login</h2>
            
            {/* --- NEW BUTTONS SECTION --- */}
            <div className="test-login-buttons" style={{marginBottom: '20px', display: 'flex', justifyContent: 'space-around'}}>
                <button type="button" 
                        onClick={() => handleTestLogin('sponsor')} 
                        className="loginBtn" 
                        style={{backgroundColor: 'green'}}>
                    Sponsor Login 
                </button>

                <button type="button" 
                        onClick={() => handleTestLogin('student')} 
                        className="loginBtn" 
                        style={{backgroundColor: 'blue'}}>
                    Student Login
                </button>

                <button type="button" 
                        onClick={() => handleTestLogin('admin')} 
                        className="loginBtn" 
                        style={{backgroundColor: 'red'}}>
                    Admin Login
                </button>
            </div>
            
            {/* --- EMAIL/PASSWORD FIELDS --- */}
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

            <button type="submit">Login</button>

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
