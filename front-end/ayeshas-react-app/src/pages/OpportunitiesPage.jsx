import {useState} from 'react';

const OpportunitiesPage = () => {
//adding dummy data that is going to be replaced by real data once the backend is developed
  const [opportunities] = useState([
    {
        id: 101,
        sponsor: 'Tech Innovations Corp (TIC)',
        projectTitle: 'AI Ethics in FinTech Research Grant',
        type: 'Research Grant',
        amount: '$15,000',
        deadline: '2026-01-30',
        focus: 'Machine Learning, Data Security',
        status: 'Open'
    },
    {
        id: 102,
        sponsor: 'Global Data Solutions (GDS)',
        projectTitle: 'Summer Internship: Cloud Infrastructure Development',
        type: 'Paid Internship',
        amount: 'N/A',
        deadline: '2026-03-15',
        focus: 'AWS, Kubernetes, DevOps',
        status: 'Open'
    },
    {
        id: 103,
        sponsor: 'CyberGuard Systems',
        projectTitle: 'Cybersecurity Capstone Project Sponsorship',
        type: 'Project Sponsorship',
        amount: '$5,000',
        deadline: '2026-01-05',
        focus: 'Network Security, Penetration Testing',
        status: 'Pending Review'
    },
    {
        id: 104,
        sponsor: 'Future Mobility Labs',
        projectTitle: 'Sustainable Computing Challenge',
        type: 'Competition Prize',
        amount: '$20,000',
        deadline: '2026-02-28',
        focus: 'Energy Efficiency, Embedded Systems',
        status: 'Open'
    },

     {
        id: 105,
        sponsor: 'Google',
        projectTitle: 'Make Us Money Challenge',
        type: 'Competition Prize',
        amount: '$0',
        deadline: '2026-02-28',
        focus: 'Embedded Systems, Money Making',
        status: 'Open'
    }
]);


  return (
    <div className="px-6 py-4 md:px-10 md:py-6 max-w-6xl mx-auto">

      <h1 className="text-4xl font-semibold text-yellow-700 mb-4 text-center underline">Opportunities/Sponsors</h1>

  <p className='text-xl font-bold cursor-pointer '>FILTER</p>
     
    <div className="space-y-6">
            {opportunities.map(opp => (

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
                            Sponsor: <span className="font-medium text-gray-700">{opp.sponsor}</span>
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            Focus: <span className="text-indigo-500">{opp.focus}</span>
                        </p>
                    </div>

                    <div className="md:w-2/5 flex flex-col items-end space-y-2">
                        
                        {/* Type and Amount */}
                        <div className="flex items-center space-x-3 text-sm font-semibold">
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{opp.type}</span>
                            <span className="text-green-600">{opp.amount === 'N/A' ? 'Unpaid' : opp.amount}</span>
                        </div>
                        
                        {/* Deadline and Status */}
                        <p className="text-sm text-gray-500">
                            Deadline: <span className="font-semibold text-gray-700">{opp.deadline}</span>
                        </p>
                        
                        {/* Action Button */}
                        <button className={`mt-3 px-4 py-2 text-sm font-semibold rounded-lg shadow-md transition duration-200 cursor-pointer ${
                            opp.status === 'Open' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-300 text-gray-800'
                        }`}>
                            {opp.status === 'Open' ? 'Apply Now' : 'Details'}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>

  );
};

export default OpportunitiesPage;