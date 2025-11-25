import "./Opportunities.css";
import { useState } from "react";
import CreatePost from "../components/CreatePost";
import ViewEditButton from "../components/ViewEditButton"; // Your modal component

// --- NEW: Simple Modal Component for Favourites ---
const FavouritePostsModal = ({ posts, onClose }) => {
  if (posts.length === 0) {
    return (
      <div className="modal-backdrop">
        <div className="modal-content">
          <h3>My Favourite Posts</h3>
          <p>You haven't favourited any posts yet!</p>
          <button onClick={onClose} className="create-post-btn">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h3>My Favourite Posts</h3>
        <ul>
          {posts.map((post, index) => (
            <li key={index} className="favourite-item">
              <strong>{post.title}</strong>
              <span className="favourite-fund">{post.fund}</span>
            </li>
          ))}
        </ul>
        <button onClick={onClose} className="create-post-btn">
          Close
        </button>
      </div>
    </div>
  );
};

// --- Main Opportunities Component ---
function Opportunities() {
  const [activeTab, setActiveTab] = useState("funding");
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);

  // --- New/Modified State ---
  const [editingPost, setEditingPost] = useState(null);
  const [isViewOnly, setIsViewOnly] = useState(false);
  
  // 1. NEW: State for tracking Favourites (using post title as the key/ID)
  const [favouritePosts, setFavouritePosts] = useState([]);
  
  // 2. NEW: State for controlling the Favourites Modal
  const [showFavouritesModal, setShowFavouritesModal] = useState(false); 

  // (Your initial mock data arrays go here...)
  const initialFundingPosts = [
    { title: "AI Student Innovation Grant", projectBy: "Aishka Verma", category: "AI", deadline: "2025-11-25", fund: "£15,000", description: "A grant for students developing new AI applications." },
    { title: "Green Energy Research Fund", projectBy: "Josie Barreto", category: "Technology", deadline: "2025-12-02", fund: "£50,000", description: "Funding for research into sustainable energy sources." },
    { title: "EdTech Startup Support", projectBy: "Ayesha Ali", category: "Education", deadline: "2025-12-20", fund: "£30,000", description: "Support for startups innovating in educational technology." },
    { title: "Healthcare Innovation Grant", projectBy: "Ehsan Daad", category: "Health", deadline: "2026-01-15", fund: "£40,000", description: "Grants for projects improving healthcare delivery." },
    { title: "AgriTech Development Fund", projectBy: "Carlos Ramirez", category: "Agriculture", deadline: "2026-02-10", fund: "£25,000", description: "Funding for technological advancements in agriculture." },
    { title: "Business Growth Initiative", projectBy: "Sofia Kim", category: "Business", deadline: "2026-03-05", fund: "£35,000", description: "Initiative to support small business growth through technology." },
    { title: "Communication Tech Grant", projectBy: "Ethan Brown", category: "Communication", deadline: "2026-04-01", fund: "£20,000", description: "Grants for projects enhancing communication technologies." },
    { title: "Environmental Solutions Fund", projectBy: "Olivia Wilson", category: "Environment", deadline: "2026-05-20", fund: "£45,000", description: "Funding for innovative solutions to environmental challenges." },
    { title: "Design Innovation Grant", projectBy: "Noah Davis", category: "Design", deadline: "2026-06-15", fund: "£28,000", description: "Grants for projects pushing the boundaries of design." },
    { title: "Tech for Good Fund", projectBy: "Emma Garcia", category: "Technology", deadline: "2026-07-10", fund: "£60,000", description: "Funding for technology projects with a social impact." },
  ];

  const initialTesterPosts = [
    { title: "Robotics Trial Program", applications: 15, payment: "£20", status: "open", deadline: "2025-12-10", description: "Test our new robotics arm." },
    { title: "Mobile App Beta Testing", applications: 30, payment: "£15", status: "open", deadline: "2026-01-05", description: "Beta test our new social media app." },
    { title: "E-Learning Platform Testing", applications: 22, payment: "£18", status: "closed", deadline: "2025-11-20", description: "Help us improve our e-learning platform." },
    { title: "Smart Home Device Testing", applications: 10, payment: "£25", status: "open", deadline: "2026-02-15", description: "Test our latest smart home device." },
    { title: "Fitness Tracker App Testing", applications: 18, payment: "£15", status: "closed", deadline: "2025-12-30", description: "Provide feedback on our fitness tracker app." },
    { title: "Virtual Reality Game Testing", applications: 25, payment: "£30", status: "open", deadline: "2026-03-10", description: "Test our new VR game experience." },
    { title: "AI Chatbot Testing", applications: 12, payment: "£22", status: "open", deadline: "2026-01-25", description: "Help us refine our AI chatbot." },
    { title: "E-Commerce Website Testing", applications: 20, payment: "£18", status: "closed", deadline: "2025-11-30", description: "Test our new e-commerce platform." },
    { title: "Language Learning App Testing", applications: 14, payment: "£16", status: "open", deadline: "2026-04-05", description: "Provide feedback on our language learning app." },
    { title: "Travel Booking Platform Testing", applications: 19, payment: "£20", status: "open", deadline: "2026-05-15", description: "Help us improve our travel booking experience." },
  ];

  const initialMyProjects = [
    { title: "AI Innovation Grant", applications: 15, category: "Technology", status: "open", deadline: "2025-11-30", description: "My project seeking AI funding." },
    { title: "UI/UX Design Challenge", applications: 12, category: "Design", status: "closed", deadline: "2025-12-15", description: "A design challenge I posted." },
    { title: "Agricultural Tech Fund", applications: 20, category: "Agriculture", status: "open", deadline: "2026-01-10", description: "Funding for my agri-tech startup." },
    { title: "Educational App Grant", applications: 18, category: "Education", status: "open", deadline: "2026-02-20", description: "Seeking funds for my educational app." },
    { title: "Business Expansion Fund", applications: 22, category: "Business", status: "closed", deadline: "2025-12-05", description: "Funding for expanding my business." },
    { title: "Communication Tech Project", applications: 14, category: "Communication", status: "open", deadline: "2026-03-15", description: "My project on new communication tech." },
    { title: "Health Tech Innovation", applications: 16, category: "Health", status: "open", deadline: "2026-04-25", description: "Seeking funding for health tech innovation." },
    { title: "Environmental Solutions Grant", applications: 19, category: "Environment", status: "closed", deadline: "2025-11-25", description: "My project for environmental solutions." },
    { title: "Creative Design Fund", applications: 11, category: "Design", status: "open", deadline: "2026-05-30", description: "Funding for my creative design project." },
    { title: "Tech for Social Good", applications: 25, category: "Technology", status: "open", deadline: "2026-06-20", description: "My tech project aimed at social good." },
  ];

  const [fundingPosts, setFundingPosts] = useState(initialFundingPosts);
  const [testerPosts, setTesterPosts] = useState(initialTesterPosts);
  const [myProjects, setMyProjects] = useState(initialMyProjects);

  // Filter function... (kept the same)
  const filterPosts = (posts) => {
    return posts.filter((post) => {
      const matchesSearch = post.title.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = category ? post.category === category : true;
      const matchesStatus = status ? post.status === status : true;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  };

  // --- NEW: Favourite Handler Function ---
  const handleFavourite = (post) => {
    // Check if the post is already favourited
    const isFavourited = favouritePosts.some(
      (favPost) => favPost.title === post.title
    );

    if (isFavourited) {
      // If already favourited, remove it (un-favourite)
      setFavouritePosts((prevFavourites) =>
        prevFavourites.filter((favPost) => favPost.title !== post.title)
      );
    } else {
      // If not favourited, add it
      setFavouritePosts((prevFavourites) => [...prevFavourites, post]);
    }
  };

  // --- Modal Handler Functions (kept the same) ---
  const openModal = (post, isView = false) => {
    // ... (modal logic) ...
    setEditingPost({
      ...post,
      status: post.status || "open",
      applications: post.applications || 0,
      payment: post.payment || "",
      description: post.description || "No description provided.",
    });
    setIsViewOnly(isView);
  };

  const handleCloseModal = () => {
    setEditingPost(null);
  };

  const handleSave = (updatedPost) => {
    // ... (save logic) ...
    if (activeTab === "tester") {
      setTesterPosts((prevPosts) =>
        prevPosts.map((p) => (p.title === updatedPost.title ? updatedPost : p))
      );
    } else if (activeTab === "my") {
      setMyProjects((prevPosts) =>
        prevPosts.map((p) => (p.title === updatedPost.title ? updatedPost : p))
      );
    }
    handleCloseModal();
  };

  const handleDelete = () => {
    // ... (delete logic) ...
    if (!editingPost) return;
    if (!window.confirm(`Are you sure you want to delete "${editingPost.title}"?`)) {
      return;
    }

    if (activeTab === "tester") {
      setTesterPosts((prevPosts) =>
        prevPosts.filter((p) => p.title !== editingPost.title)
      );
    } else if (activeTab === "my") {
      setMyProjects((prevPosts) =>
        prevPosts.filter((p) => p.title !== editingPost.title)
      );
    }
    handleCloseModal();
  };
  
  // Get the list of favourite posts to pass to the modal
  const favouriteFundingPosts = fundingPosts.filter(post => 
    favouritePosts.some(fav => fav.title === post.title)
  );


  return (
    <div className="opportunities-container">
      {/* ---- Page Title ---- */}
      <h1 className="page-title">Opportunities</h1>
      <p className="subtitle">Manage your funding and testing opportunities</p>

      {/* ---- Tab Headers ---- */}
      <div className="tabs">
        <button className={activeTab === "funding" ? "tab active" : "tab"} onClick={() => setActiveTab("funding")}>Funding Opportunities</button>
        <button className={activeTab === "tester" ? "tab active" : "tab"} onClick={() => setActiveTab("tester")}>Tester Opportunities</button>
        <button className={activeTab === "my" ? "tab active" : "tab"} onClick={() => setActiveTab("my")}>My Projects</button>
      </div>

      {/* ---- Search & Filter ---- */}
      <div className="search-filter">
        {/* ... (search and category dropdowns) ... */}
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
          <option>AI</option>
          <option>Agriculture</option>
          <option>Education</option>
          <option>Business</option>
          <option>Communication</option>
          <option>Health</option>
          <option>Environment</option>
        </select>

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

        {(activeTab === "tester" || activeTab === "my") && (
          <button
            className="create-post-btn"
            onClick={() => setShowCreateModal(true)}
          >
            + Create New Post
          </button>
        )}
        
        {/* 3. NEW: View Favourite Posts Button for Funding Tab */}
        {activeTab === "funding" && (
           <button 
             className="view-favourite-btn"
             onClick={() => setShowFavouritesModal(true)}
           >
             View Favourite Posts ({favouriteFundingPosts.length})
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
                {filterPosts(fundingPosts).map((post, index) => {
                  const isFavourited = favouritePosts.some(
                    (favPost) => favPost.title === post.title
                  );
                  return (
                    <tr key={index}>
                      <td>{post.title}</td>
                      <td>{post.projectBy}</td>
                      <td>{post.category}</td>
                      <td>{post.deadline}</td>
                      <td>{post.fund}</td>
                      <td className="action-buttons-group">
                        <button className="view-btn" onClick={() => openModal(post, true)}>View</button>
                        
                        {/* 4. NEW: Use unique class 'favourite-btn' and handle favourite state */}
                        <button 
                          className={`favourite-btn ${isFavourited ? 'favourited' : ''}`}
                          onClick={() => handleFavourite(post)}
                        >
                          {isFavourited ? 'Favourited' : 'Favourite'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* ---- Tester Opportunities ---- */}
        {activeTab === "tester" && (
          <div className="content-box">
            {/* ... (Tester content) ... */}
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
                {filterPosts(testerPosts).map((post, index) => (
                  <tr key={index}>
                    <td>{post.title}</td>
                    <td>{post.applications}</td>
                    <td>{post.payment}</td>
                    <td><span className={`status-badge ${post.status}`}>{post.status}</span></td>
                    <td>{post.deadline}</td>
                    <td className="action-buttons-group">
                      <button className="view-btn" onClick={() => openModal(post, true)}>View</button>
                      <button className="edit-btn" onClick={() => openModal(post, false)}>Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ---- My Projects ---- */}
        {activeTab === "my" && (
          <div className="content-box">
            {/* ... (My Projects content) ... */}
            <h2>My Projects</h2>
            <p>You have {filterPosts(myProjects).length} active posts.</p>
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
                {filterPosts(myProjects).map((post, index) => (
                  <tr key={index}>
                    <td>{post.title}</td>
                    <td>{post.applications}</td>
                    <td>{post.category}</td>
                    <td><span className={`status-badge ${post.status}`}>{post.status}</span></td>
                    <td>{post.deadline}</td>
                    <td className="action-buttons-group">
                      <button className="view-btn" onClick={() => openModal(post, true)}>View</button>
                      <button className="edit-btn" onClick={() => openModal(post, false)}>Edit</button>
                    </td>
                  </tr>
                ))}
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
            if (activeTab === "tester") {
              setTesterPosts((prev) => [...prev, newPost]);
            } else {
              setMyProjects((prev) => [...prev, newPost]);
            }
            setShowCreateModal(false);
          }}
        />
      )}

      {/* ---- View/Edit Modal (for all tabs) ---- */}
      {editingPost && (
        <ViewEditButton
          post={editingPost}
          type={activeTab}
          isViewOnly={isViewOnly}
          onClose={handleCloseModal}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
      
      {/* 5. NEW: Render the Favourite Posts Modal */}
      {showFavouritesModal && (
          <FavouritePostsModal 
              posts={favouriteFundingPosts} 
              onClose={() => setShowFavouritesModal(false)} 
          />
      )}
    </div>
  );
}

export default Opportunities;
