import { useState } from "react";
import "./OpportunitiesPage.css";

const OpportunitiesPage = () => {
  //adding dummy data that is going to be replaced by real data once the backend is developed
  const [opportunities] = useState([
    {
      id: 101,
      sponsor: "Tech Innovations Corp (TIC)",
      projectTitle: "AI Ethics in FinTech Research Grant",
      type: "Research Grant",
      amount: "$15,000",
      deadline: "2026-01-30",
      focus: "Machine Learning, Data Security",
      status: "Open",
    },
    {
      id: 102,
      sponsor: "Global Data Solutions (GDS)",
      projectTitle: "Summer Internship: Cloud Infrastructure Development",
      type: "Paid Internship",
      amount: "N/A",
      deadline: "2026-03-15",
      focus: "AWS, Kubernetes, DevOps",
      status: "Open",
    },
    {
      id: 103,
      sponsor: "CyberGuard Systems",
      projectTitle: "Cybersecurity Capstone Project Sponsorship",
      type: "Project Sponsorship",
      amount: "$5,000",
      deadline: "2026-01-05",
      focus: "Network Security, Penetration Testing",
      status: "Pending Review",
    },
    {
      id: 104,
      sponsor: "Future Mobility Labs",
      projectTitle: "Sustainable Computing Challenge",
      type: "Competition Prize",
      amount: "$20,000",
      deadline: "2026-02-28",
      focus: "Energy Efficiency, Embedded Systems",
      status: "Open",
    },
    {
      id: 105,
      sponsor: "Google",
      projectTitle: "Make Us Money Challenge",
      type: "Competition Prize",
      amount: "$0",
      deadline: "2026-02-28",
      focus: "Embedded Systems, Money Making",
      status: "Open",
    },
  ]);

  const [appliedCards, setAppliedCards] = useState({});
  const [savedCards, setSavedCards] = useState({});

  const toggleApply = (id) => {
    setAppliedCards((prev) => ({
      ...prev,
      [id]: !prev[id], // toggles only the clicked card
    }));
    alert(appliedCards[id] ? "Unapplied!" : "Applied!");
  };

  const toggleSave = (id) => {
    setSavedCards((prev) => ({
      ...prev,
      [id]: !prev[id], // toggles only the clicked card
    }));
  };

  return (
    <div className="opportunities-container">
      <h1 className="opportunities-header">
        Opportunities/Sponsors
      </h1>

      <div className="opportunities-list">
        {opportunities.map((opp) => (
          //the same as the my posts page except with sponsors opportunities
          <div
            key={opp.id}
            className="opportunity-card"
          >
            <div className="opportunity-info">
              <h2 className="opportunity-title">
                {opp.projectTitle}
              </h2>
              <p className="opportunity-sponsor">
                Sponsor:{" "}
                <span className="sponsor-name">{opp.sponsor}</span>
              </p>
              <p className="opportunity-focus">
                Focus: <span className="focus-text">{opp.focus}</span>
              </p>
            </div>

            <div className="opportunity-actions">
              {/* Type and Amount */}
              <div className="opportunity-badges">
                <span className="opportunity-type">
                  {opp.type}
                </span>
                <span className="opportunity-amount">
                  {opp.amount === "N/A" ? "Unpaid" : opp.amount}
                </span>
              </div>

              {/* Deadline and Status */}
              <p className="opportunity-deadline">
                Deadline:{" "}
                <span className="deadline-date">
                  {opp.deadline}
                </span>
              </p>

              {/* Apply button and styling*/}
              <div className="action-buttons">
                <button
                  className={`apply-btn ${
                    appliedCards[opp.id] ? "apply-btn-applied" : ""
                  }`}
                  onClick={() => toggleApply(opp.id)}
                >
                  Apply Now
                </button>

                {/* Saved / Bookmark button */}
                <button
                  className={`bookmark-btn ${
                    savedCards[opp.id] ? "bookmark-btn-saved" : ""
                  }`}
                  onClick={() => toggleSave(opp.id)}
                >
                  {/*bookmark icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="bookmark-icon"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M6 4v16l6-6 6 6V4z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="saved-posts-btn">
        <span>Saved Posts</span>
      </button>
    </div>
  );
};

export default OpportunitiesPage;