import React, { useState } from 'react';

// Sample data for the conversation list
const initialConversations = [
    { id: 1, name: 'TechCorp Innovations', lastMessage: 'The application process is now open.', time: '10:30 AM', unread: 2 },
    { id: 2, name: 'Global Education Fund', lastMessage: 'We need clarification on your essay.', time: 'Yesterday', unread: 0 },
    { id: 3, name: 'Startup Accelerator Group', lastMessage: 'Your profile looks promising!', time: 'Fri', unread: 0 },
    { id: 4, name: 'Academic Research Foundation', lastMessage: 'Thanks for sending the documents.', time: '01/05/25', unread: 1 },
];

// Sample messages for the active chat
const sampleMessages = [
    { id: 1, text: "Hello, I'm a student interested in your mentorship program. Could you share more details on the submission deadline?", sender: 'student', time: '9:45 AM' },
    { id: 2, text: "Welcome! The deadline for the first round is next Friday. Which specific scholarship are you applying for?", sender: 'sponsor', time: '9:50 AM' },
    { id: 3, text: "I'm applying for the 'Future Innovators Scholarship'. Thank you!", sender: 'student', time: '9:55 AM' },
];

// Avatar component (Placeholder)
const Avatar = ({ name }) => (
    <div className="w-10 h-10 bg-indigo-200 rounded-full flex items-center justify-center text-indigo-700 font-bold flex-shrink-0">
        {name.charAt(0)}
    </div>
);

const MessagesPage = () => {
    const [conversations] = useState(initialConversations);
    const [activeChat, setActiveChat] = useState(initialConversations[0]);
    const [messages] = useState(sampleMessages);

    return (
        <div className="p-4 md:p-8 h-full">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-8 border-b pb-2">
                Messages
            </h1>
            
            <div className="flex bg-white rounded-xl shadow-2xl h-[calc(100vh-160px)] min-h-[500px] overflow-hidden">
                
                {/* 1. Conversation List (Left Panel) */}
                <div className="w-full md:w-1/3 border-r border-gray-100 flex flex-col overflow-y-auto">
                    <div className="p-4 bg-gray-50 border-b">
                        <input 
                            type="text" 
                            placeholder="Search sponsors..." 
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                    </div>
                    
                    {conversations.map(conv => (
                        <div
                            key={conv.id}
                            className={`flex items-center p-4 cursor-pointer transition duration-150 ${activeChat.id === conv.id ? 'bg-indigo-50 border-l-4 border-indigo-600' : 'hover:bg-gray-50'}`}
                            onClick={() => setActiveChat(conv)}
                        >
                            <Avatar name={conv.name} />
                            <div className="ml-3 flex-1 overflow-hidden">
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold text-gray-800 truncate">{conv.name}</p>
                                    <span className="text-xs text-gray-500">{conv.time}</span>
                                </div>
                                <p className="text-sm text-gray-500 truncate">{conv.lastMessage}</p>
                            </div>
                            {conv.unread > 0 && (
                                <span className="ml-2 px-2 py-0.5 text-xs font-bold text-white bg-red-500 rounded-full">
                                    {conv.unread}
                                </span>
                            )}
                        </div>
                    ))}
                </div>

                {/* 2. Chat Window (Right Panel) */}
                <div className="flex-1 flex flex-col">
                    
                    {/* Chat Header */}
                    <div className="p-4 border-b border-gray-100 flex items-center shadow-sm">
                        <Avatar name={activeChat.name} />
                        <h3 className="ml-3 text-lg font-bold text-gray-800">{activeChat.name}</h3>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 p-6 space-y-4 overflow-y-auto bg-gray-50">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-xl shadow-md ${msg.sender === 'student' ? 'bg-indigo-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-tl-none'}`}>
                                    <p className="text-sm">{msg.text}</p>
                                    <span className={`text-xs block mt-1 ${msg.sender === 'student' ? 'text-indigo-200' : 'text-gray-500'} text-right`}>{msg.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Field */}
                    <div className="p-4 border-t border-gray-200 bg-white">
                        <div className="flex space-x-3">
                            <input
                                type="text"
                                placeholder="Type your message here..."
                                className="flex-1 p-3 border border-gray-300 rounded-full focus:ring-indigo-500 focus:border-indigo-500 transition"
                            />
                            <button className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full transition duration-150 shadow-lg transform hover:scale-[1.02]">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MessagesPage;