import "./Settings.css";
import React, { useState } from "react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("Profile");

    //Profile tab information
    const [fullName, setFullName] = useState('FinTech Corp');
    const [email, setEmail] = useState('fintechcorp06@gmail.com');
    const [password, setPassword] = useState('********');

    //Payment and Security tab information
    const [sortCode, setSortCode] = useState('00-00-00');
    const [accountNumber, setAccountNumber] = useState('12345678');
    const [accountHolderName, setAccountHolderName] = useState('FinTech Corp');
    const [is2faenabled, setIs2faenabled] = useState(true);

    //Notification tab information
    const [emailNotif, setEmailNotif] = useState(true);
    const [inWebsiteNotif, setInWebsiteNotif] = useState(true);

    //Tab content components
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
                <input type="text" value="FinTech Corp" disabled />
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
        // Single column layout for Payment and Security tab
        <div className="settings-content-grid">
            
            {/* ---- Payment Details ---- */}
            <div className="settings-payment-info"> 
                <h3>Payment Account Details</h3>

                <label>Account Holder Name</label>
                <input type="text" value={accountHolderName} onChange={(e) => setAccountHolderName(e.target.value)} />

                <label>Sort Code</label>
                <input type="text" value={sortCode} onChange={(e) => setSortCode(e.target.value)} />

                <label>Account Number</label>
                <input type="text" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} />
            </div>

            {/* ---- Two-Factor Authentication ---- */}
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

            {/* ---- Tab Content ---- */}
            <div className="settings-content">
                {activeTab === "Profile" && renderProfileTab()}
                {activeTab === "Payment and Security" && renderPaymentandSecurity()}

                <button className="save-changes-btn">Save Changes</button>
            </div>
        </div>
    );
}

