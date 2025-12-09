import "./Opportunities.css";
import { useState } from "react";
import CreatePost from "../../components/Organisation/CreatePost";
import ViewEditButton from "../../components/Organisation/ViewEditButton";
import ApplicationsModal from "../../components/Organisation/ApplicationsModal";

// Mock file data for student uploads
const mockFiles = [
  { id: 1, name: "project_proposal.pdf", size: "2.5 MB", uploadDate: "15-11-2025" },
  { id: 2, name: "budget_breakdown.xlsx", size: "500 KB", uploadDate: "15-11-2025" },
  { id: 3, name: "final_outcome_mockup.png", size: "1.2 MB", uploadDate: "16-11-2025" },
  { id: 4, name: "team_description.docx", size: "800 KB", uploadDate: "16-11-2025" },
  { id: 5, name: "resume.pdf", size: "450 KB", uploadDate: "20-11-2025" },
  { id: 6, name: "achievements.pdf", size: "1.1 MB", uploadDate: "20-11-2025" },
  { id: 7, name: "portfolio.pdf", size: "3.2 MB", uploadDate: "21-11-2025" },
  { id: 8, name: "cover_letter.docx", size: "200 KB", uploadDate: "21-11-2025" },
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
      id: "funding-1",
      title: "AI Student Innovation Grant",
      projectBy: "Aishka Verma",
      studentEmail: "aishka.verma@university.ac.uk",
      category: "AI",
      deadline: "25-11-2025",
      fund: "£15,000",
      description: "A grant for students developing new AI applications.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      id: "funding-2",
      title: "Green Energy Research Fund",
      projectBy: "Josie Barreto",
      studentEmail: "josie.b@university.ac.uk",
      category: "Technology",
      deadline: "02-12-2025",
      fund: "£50,000",
      description: "Funding for research into sustainable energy sources.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      id: "funding-3",
      title: "EdTech Startup Support",
      projectBy: "Ayesha Ali",
      studentEmail: "ayesha.ali@university.ac.uk",
      category: "Education",
      deadline: "20-12-2025",
      fund: "£30,000",
      description: "Support for startups innovating in educational technology.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      id: "funding-4",
      title: "AgriTech Development Grant",
      projectBy: "Ehsan Daad",
      studentEmail: "ehsan.daad@university.ac.uk",
      category: "Agriculture",
      deadline: "10-01-2026",
      fund: "£25,000",
      description: "Grant for projects focused on agricultural technology advancements.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      id: "funding-5",
      title: "Business Innovation Fund",
      projectBy: "Liam Smith",
      studentEmail: "liam.smth@university.ac.uk",
      category: "Business",
      deadline: "28-11-2025",
      fund: "£40,000",
      description: "Funding for innovative business ideas from students.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      id: "funding-6",
      title: "HealthTech Research Grant",
      projectBy: "Sophia Lee",
      studentEmail: "sophia.lee@university.ac.uk",
      category: "Health",
      deadline: "15-12-2025",
      fund: "£60,000",
      description: "Grant for research in health technology solutions.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      id: "funding-7",
      title: "Environmental Solutions Fund",
      projectBy: "Noah Johnson",
      studentEmail: "noah.johnson@university.ac.uk",
      category: "Environment",
      deadline: "05-01-2026",
      fund: "£35,000",
      description: "Funding for projects addressing environmental challenges.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      id: "funding-8",
      title: "Communication Tech Grant",
      projectBy: "Olivia Brown",
      studentEmail: "olivia.brown@university.ac.uk",
      category: "Communication",
      deadline: "30-12-2025",
      fund: "£20,000",
      description: "Grant for innovative communication technology projects.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      id: "funding-9",
      title: "Design Innovation Fund",
      projectBy: "Mia Davis",
      studentEmail: "mia.davis@university.ac.uk",
      category: "Design",
      deadline: "20-01-2026",
      fund: "£45,000",
      description: "Funding for cutting-edge design projects by students.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
    {
      id: "funding-10",
      title: "Tech for Good Grant",
      projectBy: "James Wilson",
      studentEmail: "james.wilson@university.ac.uk",
      category: "Technology",
      deadline: "30-11-2025",
      fund: "£55,000",
      description: "Grant for technology projects with a social impact.",
      projectFiles: [mockFiles[0], mockFiles[1], mockFiles[2], mockFiles[3]]
    },
  ];

  const initialTesterPosts = [
    {
      id: "tester-1",
      title: "Robotics Trial Program",
      applications: 2,
      payment: "£20",
      status: "open",
      deadline: "10-12-2025",
      description: "Test our new robotics arm.",
      applicants: [
        {
          studentId: "student-1",
          studentName: "John Smith",
          studentEmail: "john.smith@student.ac.uk",
          appliedDate: "20-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[5]]
        },
        {
          studentId: "student-2",
          studentName: "Emma Johnson",
          studentEmail: "emma.j@student.ac.uk",
          appliedDate: "21-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[6], mockFiles[7]]
        }
      ]
    },
    {
      id: "tester-2",
      title: "Mobile App Beta Testing",
      applications: 1,
      payment: "£15",
      status: "open",
      deadline: "05-01-2026",
      description: "Beta test our new social media app.",
      applicants: [
        {
          studentId: "student-3",
          studentName: "Sarah Williams",
          studentEmail: "sarah.w@student.ac.uk",
          appliedDate: "22-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[6]]
        }
      ]
    },
    {
      id: "tester-3",
      title: "Web Platform Usability Testing",
      applications: 2,
      payment: "£10",
      status: "closed",
      deadline: "20-12-2025",
      description: "Help us improve our web platform.",
      applicants: [
        {
          studentId: "student-4",
          studentName: "David Miller",
          studentEmail: "david.miller@university.ac.uk",
          appliedDate: "25-11-2025",
          status: "accepted",
          uploadedFiles: [mockFiles[5], mockFiles[7]]
        },
        { 
          studentId: "student-5",
          studentName: "Sophia Wilson",
          studentEmail: "sophia.wilson@university.ac.uk",
          appliedDate: "26-11-2025",
          status: "rejected",
          uploadedFiles: [mockFiles[4], mockFiles[5]]
        }
      ]
    },
    {
      id: "tester-4",
      title: "Virtual Reality Game Testing",
      applications: 2,
      payment: "£25",
      status: "open",
      deadline: "31-01-2026",
      description: "Test our latest VR game experience.",
      applicants: [
        {
          studentId: "student-6",
          studentName: "John Salth",
          studentEmail: "john.salt@student.ac.uk",
          appliedDate: "30-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[5]]
        },
        {
          studentId: "student-7",
          studentName: "Emma Snow",
          studentEmail: "emma.s@student.ac.uk",
          appliedDate: "01-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[6], mockFiles[7]]
        }
      ]
    },
    {
      id: "tester-5",
      title: "E-commerce Site Testing",
      applications: 2,
      payment: "£18",
      status: "open",
      deadline: "15-12-2025",
      description: "Help us test our new e-commerce platform.",
      applicants: [
        {
          studentId: "student-8",
          studentName: "Liam Turner",
          studentEmail: "liam.turner@university.ac.uk",
          appliedDate: "05-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[7]]
        },
        {
          studentId: "student-9",
          studentName: "Olivia Harris",
          studentEmail: "olivia.harris@university.ac.uk",
          appliedDate: "06-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        }
      ]
    },
    {
      title: "Educational Software Testing",
      applications: 3,
      payment: "£22",
      status: "open",
      deadline: "10-01-2026",
      description: "Test our new educational software for schools.",
      applicants: [
        {
          studentName: "Noah Scott",
          studentEmail: "noah.scott@university.ac.uk",
          appliedDate: "10-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        },
        {
          studentName: "Ava Green",
          studentEmail: "ava.green@university.ac.uk",
          appliedDate: "11-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        },
        {
          studentName: "Isabella Adams",
          studentEmail: "isabella.adams@university.ac.uk",
          appliedDate: "12-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        }
      ]
    },
    {
      title: "Fitness App User Testing",
      applications: 1,
      payment: "£12",
      status: "closed",
      deadline: "05-12-2025",
      description: "Help us improve our fitness tracking app.",
      applicants: [
        {
          studentName: "Mason Baker",
          studentEmail: "mason.baker@university.ac.uk",
          appliedDate: "28-11-2025",
          status: "accepted",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        }
      ]
    },
    {
      title: "Social Media Platform Testing",
      applications: 2,
      payment: "£15",
      status: "open",
      deadline: "15-01-2026",
      description: "Test new features on our social media platform.",
      applicants: [
        {
          studentName: "Ethan Campbell",
          studentEmail: "ethan.campbell@university.ac.uk",
          appliedDate: "15-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        },
        {
          studentName: "Harper Mitchell",
          studentEmail: "harper.mitchell@university.ac.uk",
          appliedDate: "16-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        }
      ]
    },
    {
      title: "Language Learning App Testing",
      applications: 1,
      payment: "£14",
      status: "open",
      deadline: "25-01-2026",
      description: "Help us test our new language learning app.",
      applicants: [
        {
          studentName: "Charlotte Perez",
          studentEmail: "charlotter.perez@university.ac.uk",
          appliedDate: "20-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        }
      ]
    },
    {
      title: "Cybersecurity Software Testing",
      applications: 2,
      payment: "£30",
      status: "open",
      deadline: "10-02-2026",
      description: "Test our latest cybersecurity solutions.",
      applicants: [
        {
          studentName: "Logan Rivera",
          studentEmail: "logan.rivera@university.ac.uk",
          appliedDate: "22-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        },
        {
          studentName: "Amelia Cooper",
          studentEmail: "amelia.cooper@university.ac.uk",
          appliedDate: "23-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6]]
        }
      ]
    },
  ];

  const initialMyProjects = [
    {
      id: "my-1",
      title: "AI Innovation Grant",
      applications: 1,
      category: "Technology",
      status: "open",
      deadline: "30-11-2025",
      description: "My project seeking AI funding.",
      applicants: [
        {
          studentId: "student-10",
          studentName: "Michael Brown",
          studentEmail: "michael.b@student.ac.uk",
          appliedDate: "18-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[5], mockFiles[7]]
        }
      ]
    },
    {
      id: "my-2",
      title: "UI/UX Design Challenge",
      applications: 0,
      category: "Design",
      status: "closed",
      deadline: "15-12-2025",
      description: "A design challenge I posted.",
      applicants: []
    },
    {
      id: "my-3",
      title: "EdTech Startup Funding",
      applications: 2,
      category: "Education",
      status: "open",
      deadline: "10-01-2026",
      description: "Funding opportunity for my EdTech startup.",
      applicants: [
        {
          studentId: "student-11",
          studentName: "Laura White",
          studentEmail: "laura.white@university.ac.uk",
          appliedDate: "22-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[6], mockFiles[7]]
        },
        {
          studentId: "student-12",
          studentName: "Daniel Harris",
          studentEmail: "daniel.harris@university.ac.uk",
          appliedDate: "23-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[4], mockFiles[6], mockFiles[7]]
        },
      ]
    },
    {
      id: "my-4",
      title: "HealthTech Research Grant",
      applications: 3,
      category: "Health",
      status: "open",
      deadline: "31-12-2025",
      description: "Research funding for my HealthTech project.",
      applicants: [
        {
          studentId: "student-13",
          studentName: "Sarah Lewis",
          studentEmail: "sarah.lewis@university.ac.uk",
          appliedDate: "25-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6], mockFiles[7]]
        },
        {
          studentId: "student-14",
          studentName: "James Walker",
          studentEmail: "james.walker@university.ac.uk",
          appliedDate: "26-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6], mockFiles[7]]
        },
        {
          studentId: "student-15",
          studentName: "Patricia Hall",
          studentEmail: "patricial.hall@university.ac.uk",
          appliedDate: "27-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6], mockFiles[7]]
        }
      ]
    },
    {
      id: "my-5",
      title: "Sustainable Tech Grant",
      applications: 5,
      category: "Environment",
      status: "open",
      deadline: "20-01-2026",
      description: "Grant for my sustainable technology project.",
      applicants: [
        {
          studentId: "student-16",
          studentName: "Steven Young",
          studentEmail: "steven.young@university.ac.uk",
          appliedDate: "30-11-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6], mockFiles[7]]
        },
        {
          studentId: "student-17",
          studentName: "Kimberly King",
          studentEmail: "kimberly.king@university.ac.uk",
          appliedDate: "01-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6], mockFiles[7]]
        }, 
        {
          studentId: "student-18",
          studentName: "Brian Wright",
          studentEmail: "brian.wright@university.ac.uk",
          appliedDate: "02-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6], mockFiles[7]]
        }, 
        {
          studentId: "student-19",
          studentName: "Angela Lopez",
          studentEmail: "angela.lopez@university.ac.uk",
          appliedDate: "03-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6], mockFiles[7]]
        }, 
        {
          studentId: "student-20",
          studentName: "Kevin Hill",
          studentEmail: "kevin.hill@university.ac.uk",
          appliedDate: "04-12-2025",
          status: "pending",
          uploadedFiles: [mockFiles[5], mockFiles[6], mockFiles[7]]
        }
      ]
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

  // Function to update application status
  const handleUpdateApplicationStatus = (postId, studentId, newStatus) => {
    // Determine which array to update based on activeTab
    if (activeTab === "tester") {
      setTesterPosts((prevPosts) =>
        prevPosts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              applicants: post.applicants.map((app) =>
                app.studentId === studentId ? { ...app, status: newStatus } : app
              ),
            };
          }
          return post;
        })
      );
    } else if (activeTab === "my") {
      setMyProjects((prevPosts) =>
        prevPosts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              applicants: post.applicants.map((app) =>
                app.studentId === studentId ? { ...app, status: newStatus } : app
              ),
            };
          }
          return post;
        })
      );
    }

    // update the selectedPost so the modal shows the updated status immediately
    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost((prevPost) => ({
        ...prevPost,
        applicants: prevPost.applicants.map((app) =>
          app.studentId === studentId ? { ...app, status: newStatus } : app
        ),
      }));
    }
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
          onUpdateApplicationStatus={handleUpdateApplicationStatus}
        />
      )}
    </div>
  );
}

export default Opportunities;
