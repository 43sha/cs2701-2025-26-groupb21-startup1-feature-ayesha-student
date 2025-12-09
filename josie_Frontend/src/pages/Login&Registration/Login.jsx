import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../App.css'; 
import Dashboard from "../Organisation/Dashboard";
const LoginPage = () => {
    
    const navigate = useNavigate();
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [status, setStatus] = React.useState(""); 

    // --- Validation Logic (Kept from your original code) ---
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
            
            let userRole = '';
            // Determine role based on the entered email
            if (formData.email.toLocaleLowerCase() === 'student@test.com') {
                userRole = 'student';
            } else if (formData.email.toLocaleLowerCase() === 'sponsor@test.com') {
                userRole = 'sponsor';
            } else if (formData.email.toLocaleLowerCase() === 'admin@test.com') {
                userRole = 'admin';
            } else {
                alert("Unknown user for test environment. Use student@test.com, sponsor@test.com, or admin@test.com.");
                return; 
            }

            let formText = "Login successful for: " + formData.email;
            setStatus(formText);
            console.log(formText);

            // Navigate based on the identified role
            if (userRole === 'sponsor') {
                // *** SPONSOR LOGIN SUCCESS ***
                navigate('/Dashboard'); 
            } else {
                // Keep other roles pointed at HomePage for now as requested
                navigate('/HomePage');
            }

            setEmail("");
            setPassword("");
        }
    };

    // --- NEW: Test Login Function (for the buttons) ---
    const handleTestLogin = (role) => {
        if (role === 'sponsor') {
            // 1. Set the email to the specific sponsor test email
            setEmail('sponsor@test.com');
            
            // 2. Set the password (can be anything, like a placeholder)
            setPassword('testpass');
            
            // 3. Immediately trigger navigation (this bypasses handleSubmit but ensures instant action)
            navigate('/Dashboard');
            
        } 
        // Student and Admin logic would go here later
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
                        style={{backgroundColor: 'gray'}}>
                    Student Login
                </button>

                <button type="button" 
                        onClick={() => handleTestLogin('admin')} 
                        className="loginBtn" 
                        style={{backgroundColor: 'gray'}}>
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