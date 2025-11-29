// src/pages/RegistrationPage.jsx
import React, { useRef } from 'react';
import '../../App.css';
import axios from 'axios';
import { Navigate } from 'react-router-dom';


const RegistrationPage = () => {
    const name = useRef(null);
    const email = useRef(null);
    const password = useRef(null);
    const repPassword = useRef(null);
    const student = useRef(null);
    const sponsor = useRef(null);
    const admin = useRef(null);

    const validateForm = () => {
        if (
            !name.current ||
            !email.current ||
            !password.current ||
            !repPassword.current ||
            !student.current ||
            !sponsor.current ||
            !admin.current
        ) {
            // If refs are not attached yet, consider invalid
            return false;
        }

        if (
            name.current.validity.valueMissing ||
            email.current.validity.valueMissing ||
            password.current.validity.valueMissing ||
            repPassword.current.validity.valueMissing
        ) {
            alert('Please fill in all text fields.');
            return false;
        }

        if (email.current.validity.typeMismatch) {
            alert('Invalid e-mail address. Please enter your e-mail again.');
            return false;
        }

        if (password.current.validity.tooShort) {
            alert('Password is too short. Please select another password');
            return false;
        }

        if (password.current.value !== repPassword.current.value) {
            alert('Passwords do not match. Please retry');
            return false;
        }

        if (!student.current.checked && !sponsor.current.checked && !admin.current.checked) {
            alert('Please check at least one checkbox to select being a student, sponsor or a admin in the system.');
            return false;
        }

       /** if (tos.current.validity.valueMissing) {
            alert('Please agree to the Terms and Conditions, and Privacy Policy.');
            return false;
        } */ 

        return true;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!validateForm()) return;

        let selectedRole = '';
        if (student.current.checked) {
            selectedRole = 'student';
        } else if (sponsor.current.checked) {
            selectedRole = 'sponsor';
        } else if (admin.current.checked) {
            selectedRole = 'admin';
        }

        if (selectedRole === '') {
            alert('No role slected');
            return;
        }

        try {
            const response = await axios.post('http://localhost:8080/user', {
                name: name.current.value,
                email: email.current.value,
                password: password.current.value,
                student: student.current.checked,
                sponsor: sponsor.current.checked,
                admin: admin.current.checked,
            });

            console.log(response); 

            if (response.status === 201) {
                alert('Registered successfully.');
            }

            
// PUT THE ACTUAL NAVIGATION FOR THE DASHBOARDS HERE //
            if (selectedRole === 'student') {
                Navigate('/StudentDashboard');
            } else if (selectedRole === 'sponsor') {
                Navigate('/SponsorsDashboard');
            } else if (selectedRole === 'admin') {
                Navigate('/AdminDashboard');
            }

            // Clear input fields after successful registration
            name.current.value = '';
            email.current.value = '';
            password.current.value = '';
            repPassword.current.value = '';
            student.current.checked = false;
            sponsor.current.checked = false;
            admin.current.checked = false;
        } catch (error) {
            console.error(error);
            alert('Registration failed. See console for details.');
        }

        let seelctedRole = '';
        if (student.current.checked) {
            selectedRole = 'student';
        } else if (sponsor.current.checked) {
            selectedRole = 'sponsor';
        } else if (admin.current.checked) {
            selectedRole = 'admin';
        }
    };

    return (
        <form className="registration" noValidate onSubmit={handleSubmit}>
            <label className="labelText">Name: </label>
            <input type="text" className="inputText" ref={name} name="name" required autoComplete="off" />
            <br />
            <br />

            <label className="labelText">Email: </label>
            <input type="email" className="inputText" ref={email} name="email" required autoComplete="off" />
            <br />
            <br />

            <label className="labelText">Password: </label>
            <input type="password" className="inputText" ref={password} name="password" required minLength={8} />
            <br />
            <br />

            <label className="labelText">Re-type password: </label>
            <input type="password" className="inputText" ref={repPassword} name="repPassword" required />
            <br />
            <br />

            <input type="checkbox" ref={student} name="student" value="student" />
            <label>I want to register as a Student.</label>
            <br />

            <input type="checkbox" ref={sponsor} name="sponsor" value="sponsor" />
            <label>I want to register as a Sponsor.</label>
            <br />

            <input type="checkbox" ref={admin} name="admin" value="admin" />
            <label>I want to register as an Admin.</label>
            <br />
            <br />

            <button type="submit">Submit</button>
        </form>
    );
};

export default RegistrationPage;