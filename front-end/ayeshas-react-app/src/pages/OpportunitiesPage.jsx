import { useState } from "react";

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
    <div className="px-6 py-4 md:px-10 md:py-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 border-b pb-3 text-center">
        Opportunities/Sponsors
      </h1>

      <div className="space-y-6">
        {opportunities.map((opp) => (
          //the same as the my posts page exept with sponsors opportunities
          <div
            key={opp.id}
            className="bg-white p-5 border border-gray-200 rounded-lg shadow-sm flex justify-between items-center transition hover:shadow-md transition duration-200 hover:scale-105 "
          >
            <div className="mb-4 md:mb-0 md:w-3/5">
              <h2 className="text-2xl font-bold text-indigo-900 cursor-pointer">
                {opp.projectTitle}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Sponsor:{" "}
                <span className="font-medium text-gray-700">{opp.sponsor}</span>
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Focus: <span className="text-indigo-500">{opp.focus}</span>
              </p>
            </div>

            <div className="md:w-2/5 flex flex-col items-end space-y-2">
              {/* Type and Amount */}
              <div className="flex items-center space-x-3 text-sm font-semibold">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                  {opp.type}
                </span>
                <span className="text-green-600">
                  {opp.amount === "N/A" ? "Unpaid" : opp.amount}
                </span>
              </div>

              {/* Deadline and Status */}
              <p className="text-sm text-gray-500">
                Deadline:{" "}
                <span className="font-semibold text-gray-700">
                  {opp.deadline}
                </span>
              </p>

              {/* Apply button and styling*/}
              <div className="flex flex-row items-center gap-2">
                <button
                  className={`px-4 py-2 rounded transition-colors duration-200 ${
                    appliedCards[opp.id]
                      ? "bg-indigo-600 text-white hover:bg-indigo-900"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                  onClick={() => toggleApply(opp.id)}
                >
                  Apply Now
                </button>

                {/* Saved / Bookmark button */}
                <button
                  className={`px-4 py-2 rounded border transition-colors duration-200 ${
                    savedCards[opp.id]
                      ? "bg-red-500 text-white border-red-500 hover:bg-red-600"
                      : "bg-white text-red-500 border-red-500 hover:bg-red-100"
                  }`}
                  onClick={() => toggleSave(opp.id)}
                >
                  {/*bookmark icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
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
      <button className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-full shadow-lg flex justify-center items-center space-x-2 transition duration-200">
        <span>Saved Posts</span>
      </button>
    </div>
  );
};

export default OpportunitiesPage;
