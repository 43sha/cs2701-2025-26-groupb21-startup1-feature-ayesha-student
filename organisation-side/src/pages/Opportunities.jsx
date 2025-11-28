import "./Opportunities.css";
import { useState } from "react";
import CreatePost from "../components/CreatePost";
import ViewEditButton from "../components/ViewEditButton";
import ApplicationsModal from "../components/ApplicationsModal";

// Mock file data for student uploads
const mockFiles = [
  { id: 1, name: "project_proposal.pdf", size: "2.5 MB", uploadDate: "2025-11-15" },
  { id: 2, name: "budget_breakdown.xlsx", size: "500 KB", uploadDate: "2025-11-15" },
  { id: 3, name: "final_outcome_mockup.png", size: "1.2 MB", uploadDate: "2025-11-16" },
  { id: 4, name: "team_description.docx", size: "800 KB", uploadDate: "2025-11-16" },
  { id: 5, name: "resume.pdf", size: "450 KB", uploadDate: "2025-11-20" },
  { id: 6, name: "achievements.pdf", size: "1.1 MB", uploadDate: "2025-11-20" },
  { id: 7, name: "portfolio.pdf", size: "3.2 MB", uploadDate: "2025-11-21" },
  { id: 8, name: "cover_letter.docx", size: "200 KB", uploadDate: "2025-11-21" },
];

// --- Favourites Modal Component ---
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
  const [editingPost, setEditingPost] = useState(null);
  const [isViewOnly, setIsViewOnly] = useState(false);
  const [favouritePosts, setFavouritePosts] = useState([]);
  const [showFavouritesModal, setShowFavouritesModal] = useState(false);
  
  // New state for Applications Modal
  const [showApplicationsModal, setShowApplicationsModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  // Enhanced initial data with student emails, project files, and applicants
  const initialFundingPosts = [
    {
      title: "AI Student Innovation Grant",
      projectBy: "Aishka Verma",
      studentEmail: "aishka.verma@university.ac.uk",
      category: "AI",
      deadline: "2025-11-25",
      fund: "£15,000",
      description: "A grant for students developing new AI applications.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      title: "Green Energy Research Fund",
      projectBy: "Josie Barreto",
      studentEmail: "josie.b@university.ac.uk",
      category: "Technology",
      deadline: "2025-12-02",
      fund: "£50,000",
      description: "Funding for research into sustainable energy sources.",
      projectFiles: [mockFiles[0], mockFiles[2]]
    },
    {
      title: "EdTech Startup Support",
      projectBy: "Ayesha Ali",
      studentEmail: "ayesha.ali@university.ac.uk",
      category: "Education",
      deadline: "2025-12-20",
      fund: "£30,000",
      description: "Support for startups innovating in educational technology.",
      projectFiles: [mockFiles[1], mockFiles[3]]
    },
  ];

  const initialTesterPosts = [
    {
      title: "Robotics Trial Program",
      applications: 2,
      payment: "£20",
      status: "open",
      deadline: "2025-12-10",
      description: "Test our new robotics arm.",
      applicants: [
        {
          studentName: "John Smith",
          studentEmail: "john.smith@student.ac.uk",
          appliedDate: "2025-11-20",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[5]]
        },
        {
          studentName: "Emma Johnson",
          studentEmail: "emma.j@student.ac.uk",
          appliedDate: "2025-11-21",
          status: "reviewed",
          uploadedFiles: [mockFiles[6], mockFiles[7]]
        }
      ]
    },
    {
      title: "Mobile App Beta Testing",
      applications: 1,
      payment: "£15",
      status: "open",
      deadline: "2026-01-05",
      description: "Beta test our new social media app.",
      applicants: [
        {
          studentName: "Sarah Williams",
          studentEmail: "sarah.w@student.ac.uk",
          appliedDate: "2025-11-22",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[6]]
        }
      ]
    },
  ];

  const initialMyProjects = [
    {
      title: "AI Innovation Grant",
      applications: 1,
      category: "Technology",
      status: "open",
      deadline: "2025-11-30",
      description: "My project seeking AI funding.",
      applicants: [
        {
          studentName: "Michael Brown",
          studentEmail: "michael.b@student.ac.uk",
          appliedDate: "2025-11-18",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[5], mockFiles[7]]
        }
      ]
    },
    {
      title: "UI/UX Design Challenge",
      applications: 0,
      category: "Design",
      status: "closed",
      deadline: "2025-12-15",
      description: "A design challenge I posted.",
      applicants: []
    },
  ];

  const [fundingPosts, setFundingPosts] = useState(initialFundingPosts);
  const [testerPosts, setTesterPosts] = useState(initialTesterPosts);
  const [myProjects, setMyProjects] = useState(initialMyProjects);

  const filterPosts = (posts) => {
    return posts.filter((post) => {
      const matchesSearch = post.title.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = category ? post.category === category : true;
      const matchesStatus = status ? post.status === status : true;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  };

  const handleFavourite = (post) => {
    const isFavourited = favouritePosts.some((favPost) => favPost.title === post.title);
    if (isFavourited) {
      setFavouritePosts((prevFavourites) =>
        prevFavourites.filter((favPost) => favPost.title !== post.title)
      );
    } else {
      setFavouritePosts((prevFavourites) => [...prevFavourites, post]);
    }
  };

  const openModal = (post, isView = false) => {
    setEditingPost({
      ...post,
      status: post.status || "open",
      applications: post.applications || 0,
      payment: post.payment || "",
      description: post.description || "No description provided.",
    });
    setIsViewOnly(isView);
  };

  const openApplicationsModal = (post) => {
    setSelectedPost(post);
    setShowApplicationsModal(true);
  };

  const handleCloseModal = () => {
    setEditingPost(null);
  };

  const handleSave = (updatedPost) => {
    if (activeTab === "funding") {
      setFundingPosts((prevPosts) =>
        prevPosts.map((p) => (p.title === updatedPost.title ? updatedPost : p))
      );
    } else if (activeTab === "tester") {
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

  const favouriteFundingPosts = fundingPosts.filter((post) =>
    favouritePosts.some((fav) => fav.title === post.title)
  );

  return (
    <div className="opportunities-container">
      <h1 className="page-title">Opportunities</h1>
      <p className="subtitle">Manage your funding and testing opportunities</p>

      <div className="tabs">
        <button className={activeTab === "funding" ? "tab active" : "tab"} onClick={() => setActiveTab("funding")}>
          Funding Opportunities
        </button>
        <button className={activeTab === "tester" ? "tab active" : "tab"} onClick={() => setActiveTab("tester")}>
          Tester Opportunities
        </button>
        <button className={activeTab === "my" ? "tab active" : "tab"} onClick={() => setActiveTab("my")}>
          My Projects
        </button>
      </div>

      <div className="search-filter">
        <input
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          type="text"
          placeholder="Search posts..."
          className="search-input"
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)} className="category-dropdown">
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
          <>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="status-dropdown">
              <option value="">Status</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>

            <button className="create-post-btn" onClick={() => setShowCreateModal(true)}>
              + Create New Post
            </button>
          </>
        )}

        {activeTab === "funding" && (
          <button className="view-favourite-btn" onClick={() => setShowFavouritesModal(true)}>
            View Favourite Posts ({favouriteFundingPosts.length})
          </button>
        )}
      </div>

      <div className="tab-content">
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
                  const isFavourited = favouritePosts.some((favPost) => favPost.title === post.title);
                  return (
                    <tr key={index}>
                      <td>{post.title}</td>
                      <td>{post.projectBy}</td>
                      <td>{post.category}</td>
                      <td>{post.deadline}</td>
                      <td>{post.fund}</td>
                      <td className="action-buttons-group">
                        <button className="view-btn" onClick={() => openModal(post, true)}>
                          View
                        </button>
                        <button
                          className={`favourite-btn ${isFavourited ? "favourited" : ""}`}
                          onClick={() => handleFavourite(post)}
                        >
                          {isFavourited ? "Favourited" : "Favourite"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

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
                {filterPosts(testerPosts).map((post, index) => (
                  <tr key={index}>
                    <td>{post.title}</td>
                    <td>{post.applications}</td>
                    <td>{post.payment}</td>
                    <td>
                      <span className={`status-badge ${post.status}`}>{post.status}</span>
                    </td>
                    <td>{post.deadline}</td>
                    <td className="action-buttons-group">
                      <button className="view-btn" onClick={() => openModal(post, true)}>
                        View
                      </button>
                      <button className="edit-btn" onClick={() => openModal(post, false)}>
                        Edit
                      </button>
                      <button className="applications-btn" onClick={() => openApplicationsModal(post)}>
                        Applications ({post.applicants?.length || 0})
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "my" && (
          <div className="content-box">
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
                    <td>
                      <span className={`status-badge ${post.status}`}>{post.status}</span>
                    </td>
                    <td>{post.deadline}</td>
                    <td className="action-buttons-group">
                      <button className="view-btn" onClick={() => openModal(post, true)}>
                        View
                      </button>
                      <button className="edit-btn" onClick={() => openModal(post, false)}>
                        Edit
                      </button>
                      <button className="applications-btn" onClick={() => openApplicationsModal(post)}>
                        Applications ({post.applicants?.length || 0})
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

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

      {showFavouritesModal && (
        <FavouritePostsModal posts={favouriteFundingPosts} onClose={() => setShowFavouritesModal(false)} />
      )}

      {showApplicationsModal && selectedPost && (
        <ApplicationsModal
          post={selectedPost}
          type={activeTab}
          onClose={() => {
            setShowApplicationsModal(false);
            setSelectedPost(null);
          }}
        />
      )}
    </div>
  );
}

export default Opportunities;
