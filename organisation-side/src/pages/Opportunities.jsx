    import "./Opportunities.css";
    import { useState } from "react";
    import CreatePost from "../components/CreatePost";

    function Opportunities() {

    const [activeTab, setActiveTab] = useState("funding");
    const [searchText, setSearchText] = useState("");
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState("");
    const [showCreateModal, setShowCreateModal] = useState(false);

    return (
        <div className="opportunities-container">

        {/* ---- Page Title ---- */}
        <h1 className="page-title">Opportunities</h1>
        <p className="subtitle">Manage your funding and testing opportunities</p>

        {/* ---- Tab Headers ---- */}
        <div className="tabs">
            <button 
                className={activeTab === "funding" ? "tab active" : "tab"}
                onClick={() => setActiveTab("funding")}
            >
                Funding Opportunities
            </button>

            <button 
                className={activeTab === "tester" ? "tab active" : "tab"}
                onClick={() => setActiveTab("tester")}
            >
                Tester Opportunities
            </button>

            <button 
                className={activeTab === "my" ? "tab active" : "tab"}
                onClick={() => setActiveTab("my")}
            >
                My Projects
            </button>
        </div>

        {/* ---- Search & Filter ---- */}
        <div className="search-filter">
            <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                type="text"
                placeholder="Search posts..."
                className="search-input"
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="category-dropdown"
            >
                <option value="">Category</option>
                <option>Technology</option>
                <option>Design</option>
                <option>Agriculture</option>
                <option>Education</option>
                <option>Business</option>
                <option>Communication</option>
                <option>Health</option>
                <option>Environment</option>
            </select>

            {/* Status filter for only Tester and My Projects sections */}
            {(activeTab === "tester" || activeTab === "my") && (
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="status-dropdown"
                >
                    <option value="">Status</option>
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                </select>
            )}

            {/* ---- Create New Post Button ---- */}
            {(activeTab === "tester" || activeTab === "my") && (
                <button
                    className="create-post-btn"
                    onClick={() => setShowCreateModal(true)}
                >
                    + Create New Post
                </button>
            )}
        </div>

        {/* ---- Tab Content ---- */}
        <div className="tab-content">

            {/* ---- Funding Opportunities ---- */}
            {activeTab === "funding" && (
            <div className="content-box">
                <h2>Funding Opportunities</h2>
                <table className="opportunity-table">
                <thead>
                    <tr>
                    <th>Title</th>
                    <th>Project By</th>
                    <th>Category</th>
                    <th>Deadline</th>
                    <th>Fund Required</th>
                    <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>AI Student Innovation Grant</td>
                        <td>Aishka Verma</td>
                        <td>AI</td>
                        <td>25 Nov 2025</td>
                        <td>$15,000</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Favourite</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Green Energy Research Fund</td>
                        <td>Josie Barreto</td>
                        <td>Technology</td>
                        <td>02 Dec 2025</td>
                        <td>$50,000</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Favourite</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Healthcare Innovation Award</td>
                        <td>Ayesha Ali</td>
                        <td>Health</td>
                        <td>15 Jan 2026</td>
                        <td>$30,000</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Favourite</button>
                        </td>
                    </tr>

                    <tr>
                        <td>EdTech Development Grant</td>
                        <td>Ehsan Daad</td>
                        <td>Education</td>
                        <td>25 Jan 2026</td>
                        <td>$20,000</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Favourite</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Smart Agriculture Funding</td>
                        <td>Jimmy Fallon</td>
                        <td>Agriculture</td>
                        <td>05 Feb 2026</td>
                        <td>$40,000</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Favourite</button>
                        </td>   
                    </tr>
                </tbody>
                </table>
            </div>
            )}

            {/* ---- Tester Opportunities ---- */}
            {activeTab === "tester" && (
            <div className="content-box">
                <h2>Tester Opportunities</h2>
                <table className="opportunity-table">
                <thead>
                    <tr>
                    <th>Title</th>
                    <th>Applications Received</th>
                    <th>Payment (per hour)</th>
                    <th>Status</th>
                    <th>Deadline</th>
                    <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>Robotics Trial Program</td>
                        <td>15</td>
                        <td>$20</td>
                        <td><span className="status-badge open">Open</span></td>
                        <td>10 Dec 2025</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Mobile App Beta Testing</td>
                        <td>30</td>
                        <td>$15</td>
                        <td><span className="status-badge open">Open</span></td>
                        <td>05 Jan 2026</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Smart Home Device Testing</td>
                        <td>25</td>
                        <td>$25</td>
                        <td><span className="status-badge closed">Closed</span></td>
                        <td>20 Jan 2026</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Wearable Tech User Testing</td>
                        <td>40</td>
                        <td>$30</td>
                        <td><span className="status-badge open">Open</span></td>
                        <td>30 Jan 2026</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>

                    <tr>
                        <td>VR Gaming Experience Test</td>
                        <td>10</td>
                        <td>$50</td>
                        <td><span className="status-badge closed">Closed</span></td>
                        <td>15 Feb 2026</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>
                </tbody>
                </table>
            </div>
            )}

            {/* ---- My Projects ---- */}
            {activeTab === "my" && (
            <div className="content-box">
                <h2>My Projects</h2>
                <p>You have 7 active posts.</p>

                <table className="opportunity-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Applications Received</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Deadline</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                <tbody>
                    <tr>
                        <td>AI Innovation Grant</td>
                        <td>15</td>
                        <td>Technology</td>
                        <td><span className="status-badge open">Open</span></td>
                        <td>30 Nov 2025</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>

                    <tr>
                        <td>UI/UX Design Challenge</td>
                        <td>12</td>
                        <td>Design</td>
                        <td><span className="status-badge closed">Closed</span></td>
                        <td>15 Dec 2025</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>

                    <tr>
                        <td>EdTech App Testing</td>
                        <td>20</td>
                        <td>Education</td>
                        <td><span className="status-badge open">Open</span></td>
                        <td>10 Jan 2026</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Smart Agriculture Funding</td>
                        <td>40</td>
                        <td>Agriculture</td>
                        <td><span className="status-badge open">Open</span></td>
                        <td>05 Feb 2026</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Healthcare Innovation Award</td>
                        <td>30</td>
                        <td>Health</td>
                        <td><span className="status-badge closed">Closed</span></td>
                        <td>15 Jan 2026</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>

                    <tr>
                        <td>Green Energy Research Fund</td>
                        <td>50</td>
                        <td>Environment</td>
                        <td><span className="status-badge closed">Closed</span></td>
                        <td>02 Dec 2025</td>
                        <td>
                            <button className="view-btn">View</button>
                            <button className="edit-btn">Edit</button>
                        </td>
                    </tr>
                </tbody>
                </table>
            </div>
            )}

        </div>
        {/* ---- Create Post Modal ---- */}
        {showCreateModal && (
            <CreatePost 
                type={activeTab === "tester" ? "tester" : "my"}
                onClose={() => setShowCreateModal(false)}
                onCreate={(newPost) => {
                    console.log("NEW POST CREATED:", newPost);
                    setShowCreateModal(false);
                }}
            />
        )}
    </div>
    );
    }

    export default Opportunities;
