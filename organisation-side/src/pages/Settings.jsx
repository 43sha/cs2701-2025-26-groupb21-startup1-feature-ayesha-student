import "./Settings.css";
import React, { useState } from "react";

export default function Settings() {
    const [activeTab, setActiveTab] = useState("Profile");

    // Profile tab information
    const [fullName, setFullName] = useState('FinTech Corp');
    const [email, setEmail] = useState('fintechcorp06@gmail.com');
    const [password, setPassword] = useState('********');

    // Payment and Security tab information
    const [isUKOrganization, setIsUKOrganization] = useState(true);

    const [sortCode, setSortCode] = useState('00-00-00');
    const [accountNumber, setAccountNumber] = useState('12345678');
    const [accountHolderName, setAccountHolderName] = useState('FinTech Corp');
    const [is2faenabled, setIs2faenabled] = useState(true);

    // Card Details for Non-UK
    const [cardNumber, setCardNumber] = useState('');
    const [expiryDate, setExpiryDate] = useState('');

    // Error States
    const [sortCodeError, setSortCodeError] = useState('');
    const [accountNumberError, setAccountNumberError] = useState('');
    const [cardNumberError, setCardNumberError] = useState('');
    const [expiryDateError, setExpiryDateError] = useState('');

    // --- Input Validation Functions ---

    const handleNumberInput = (event) => {
        if (!/[0-9]/.test(event.key)) {
            event.preventDefault();
        }
    };

    const validateSortCode = (value) => {
        setSortCode(value);
        const regex = /^\d{2}-\d{2}-\d{2}$/;
        
        if (value === '') {
            setSortCodeError('');
        } else if (!regex.test(value)) {
            setSortCodeError('Sort Code must be in the format 00-00-00.');
        } else {
            setSortCodeError('');
        }
    };

    const validateAccountNumber = (value) => {
        const limitedValue = value.replace(/[^0-9]/g, '').slice(0, 8);
        setAccountNumber(limitedValue);
        
        if (limitedValue.length > 8) { 
            setAccountNumberError('Account Number cannot exceed 8 digits.');
        } else if (limitedValue.length < 8 && limitedValue.length > 0) {
            setAccountNumberError('Account Number must be 8 digits long.');
        } else {
            setAccountNumberError('');
        }
    };

    //Card number and expiry date validation
    const validateCardNumber = (value) => {
        const numbersOnly = value.replace(/[^0-9]/g, '').slice(0, 16);
        setCardNumber(numbersOnly);

        if (numbersOnly.length > 0 && numbersOnly.length < 16) {
            setCardNumberError('Card Number must be 16 digits.');
        } else {
            setCardNumberError('');
        }
    };
    
    const validateExpiryDate = (value) => {
        let input = value.replace(/[^0-9]/g, '');
        let formattedInput = input;

        // Auto insert slash after 2 digits
        if (input.length > 2) {
            formattedInput = input.slice(0, 2) + '/' + input.slice(2, 4);
        }
        
        // Limit to MM/YY (5 characters)
        formattedInput = formattedInput.slice(0, 5);
        setExpiryDate(formattedInput);

        // Basic format validation
        if (formattedInput.length === 5) {
            const [month, year] = formattedInput.split('/');
            const monthInt = parseInt(month);
            
            if (monthInt === 0 || monthInt > 12) {
                 setExpiryDateError('Invalid month (01-12).');
            } else if (!/^\d{2}\/\d{2}$/.test(formattedInput)) {
                 setExpiryDateError('Format must be MM/YY.');
            } else {
                 setExpiryDateError('');
            }
        } else if (formattedInput.length > 0 && formattedInput.length < 5) {
             setExpiryDateError('Expiry Date must be MM/YY.');
        } else {
            setExpiryDateError('');
        }
    };

    // Notification tab information
    const [emailNotif, setEmailNotif] = useState(true);
    const [inWebsiteNotif, setInWebsiteNotif] = useState(true);

    // --- Tab Content Components ---

    const renderProfileTab = () => (
        <div className="settings-content-grid">
             {/* ---- Profile Information Section ---- */}
             <div className="settings-profile-info">
                 <h3>Profile Information</h3>
                 <label>Full Name</label>
                 <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} />

                 <label>Email Address</label>
                 <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

                 <label>Organisation</label>
                 <input type="text" value="FinTech Corp" disabled className="disabled-input" />
             </div>

             {/* Password and Notifications section */}
             <div className="settings-password-notifications">
                 <h3>Security and Notifications</h3>
                 
                 <label>Password</label>
                 <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                 
                 <div className="settings-notifications">
                     <label>Email Notifications</label>
                     <button
                         className={emailNotif ? "toggle-btn on" : "toggle-btn off"}
                         onClick={() => setEmailNotif(!emailNotif)}
                     >
                         {emailNotif ? "Enabled" : "Disabled"}
                     </button>
                 </div>

                 <div className="settings-notifications">
                     <label>In-Website Notifications</label>
                     <button
                         className={inWebsiteNotif ? "toggle-btn on" : "toggle-btn off"}
                         onClick={() => setInWebsiteNotif(!inWebsiteNotif)}
                     >
                         {inWebsiteNotif ? "Enabled" : "Disabled"}
                     </button>
                 </div>
             </div>
         </div>
    );

    const renderPaymentandSecurity = () => (
        <div className="settings-content-grid">
            
            {/* ---- Payment Details Column ---- */}
            <div className="settings-payment-info"> 
                <h3>Payment Account Details</h3>
                
                {/* --- Organisation Location Selector --- */}
                <div className="settings-location-selector">
                    <label>Organisation Location:</label> 
                    <button 
                        onClick={() => setIsUKOrganization(!isUKOrganization)}
                        className={isUKOrganization ? "toggle-btn on" : "toggle-btn off"}
                    >
                        {isUKOrganization ? "United Kingdom" : "Outside UK (Card)"}
                    </button>
                </div>

                <label>Account Holder Name</label>
                <input type="text" value={accountHolderName} onChange={(e) => setAccountHolderName(e.target.value)} />

                {/* --- UK Bank Details --- */}
                {isUKOrganization ? (
                    <>
                        <label>Sort Code</label>
                        <input 
                            type="text" 
                            value={sortCode} 
                            onChange={(e) => validateSortCode(e.target.value)}
                            onKeyPress={handleNumberInput}
                            maxLength="8"
                            placeholder="00-00-00"
                            // input-error class for wrong sort code
                            className={sortCodeError ? 'input-error' : ''} 
                        />
                        {/* error-message class for wrong sort code */}
                        {sortCodeError && <p className="error-message">{sortCodeError}</p>}

                        <label>Account Number (Max 8 Digits)</label>
                        <input 
                            type="text" 
                            value={accountNumber} 
                            onChange={(e) => validateAccountNumber(e.target.value)} 
                            onKeyPress={handleNumberInput}
                            maxLength="8"
                            // input-error class for wrong account number details
                            className={accountNumberError ? 'input-error' : ''}
                        />
                        {/* ---- error-message class for empty or wrong accound number details */}
                        {accountNumberError && <p className="error-message">{accountNumberError}</p>}
                    </>
                ) : (
                    /* --- Non-UK Card Details --- */
                    <>
                        {/* CARD FIELDS - Card Number */}
                        <label>Card Number (Max 16 Digits)</label>
                        <input 
                            type="text" 
                            value={cardNumber} 
                            onChange={(e) => validateCardNumber(e.target.value)}
                            onKeyPress={handleNumberInput} // 🟢 NUMBERS ONLY
                            maxLength="16" // 🟢 MAX LENGTH
                            placeholder="XXXX XXXX XXXX XXXX"
                            className={cardNumberError ? 'input-error' : ''}
                        />
                        {cardNumberError && <p className="error-message">{cardNumberError}</p>}

                        {/* CARD FIELDS - Expiry Date */}
                        <label>Expiry Date (MM/YY)</label>
                        <input 
                            type="text" 
                            value={expiryDate} 
                            onChange={(e) => validateExpiryDate(e.target.value)} 
                            onKeyPress={handleNumberInput} // 🟢 NUMBERS ONLY
                            maxLength="5" // 🟢 MAX LENGTH
                            placeholder="MM/YY"
                            className={expiryDateError ? 'input-error' : ''}
                        />
                        {expiryDateError && <p className="error-message">{expiryDateError}</p>}
                    </>
                )}
            </div>

            {/* ---- Security Column ---- */}
            <div className="settings-security-info"> 
                <h3>Security</h3> 
                <div className="settings-2fa">
                    <label>Two-Factor Authentication (2FA)</label>
                    <button
                        className={is2faenabled ? "toggle-btn on" : "toggle-btn off"}
                        onClick={() => setIs2faenabled(!is2faenabled)}
                    >
                        {is2faenabled ? "Enabled" : "Disabled"}
                    </button>
                </div>
            </div>
        </div>
    );

    // Main return
    return (
        <div className="settings-page-container">
            <h1>Settings</h1>

            {/* ---- Tabs Navigation ---- */}
            <div className="settings-tabs">
                <button
                    className={activeTab === "Profile" ? "tab-btn active" : "tab-btn"}
                    onClick={() => setActiveTab("Profile")}
                >
                    Profile
                </button>
                <button
                    className={activeTab === "Payment and Security" ? "tab-btn active" : "tab-btn"}
                    onClick={() => setActiveTab("Payment and Security")}
                >
                    Payment & Security
                </button>
            </div>

            <hr className="tab-separator"/> 

            {/* ---- Tab Content ---- */}
            <div className="settings-content">
                {activeTab === "Profile" && renderProfileTab()}
                {activeTab === "Payment and Security" && renderPaymentandSecurity()}

                <button className="save-changes-btn">Save Changes</button>
            </div>
        </div>
    );
}
