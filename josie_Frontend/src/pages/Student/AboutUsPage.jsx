// Simple React component with hardcoded SDG 9 content
// No functions, minimal JSX, TailwindCSS styling
// Paste into your React project (e.g., App.jsx)

import React from 'react';

export default function SDG9Page() {

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold text-indigo-700">SDG 9 — Industry, Innovation & Infrastructure</h1>
        <p className="mt-4 text-gray-700 text-sm leading-relaxed">
          SDG 9 focuses on building resilient infrastructure, promoting inclusive and sustainable industrialisation,
          and fostering innovation. A key part of this is ensuring young innovators and students have the
          opportunities and resources to bring their ideas to life.
        </p>

        <h2 className="text-xl font-semibold mt-6">Problem Focus</h2>
        <p className="mt-2 text-gray-700 text-sm leading-relaxed">
          Many UK students have strong early-stage ideas in technology, design and innovation, but struggle to turn
          them into real funded projects. They often lack financial support, mentorship and visibility. This challenge
          directly links to SDG 9, as unlocking student innovation strengthens infrastructure, industry and
          technological progress.
        </p>

        <p className="mt-2 text-gray-700 text-sm leading-relaxed">
          Our platform aims to close this gap by connecting students with sponsors who can support their ideas through
          funding, mentorship and collaboration opportunities.
        </p>

        <h2 className="text-xl font-semibold mt-6">How We Help</h2>
        <ul className="mt-3 text-sm text-gray-700 list-disc ml-6 space-y-1">
          <li>Displays student innovation projects clearly.</li>
          <li>Shows what support (funding or mentorship) each student needs.</li>
          <li>Allows sponsors to quickly discover ideas aligned with SDG 9.</li>
          <li>Helps students gain visibility for early-stage concepts.</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6">Example Student Projects</h2>
        <div className="mt-4 space-y-4">
          <div className="p-4 bg-indigo-50 rounded-lg">
            <h3 className="font-semibold text-indigo-700">Low-Cost Air Quality Sensor</h3>
            <p className="text-sm text-gray-700 mt-1">
              A simple IoT-based sensor system designed by students to track pollution around schools.
            </p>
            <p className="text-xs text-gray-600 mt-1">Funding needed: £3,500</p>
          </div>

          <div className="p-4 bg-indigo-50 rounded-lg">
            <h3 className="font-semibold text-indigo-700">Accessible Design Toolkit</h3>
            <p className="text-sm text-gray-700 mt-1">
              A toolkit helping young innovators design more accessible user interfaces.
            </p>
            <p className="text-xs text-gray-600 mt-1">Funding needed: £1,200</p>
          </div>

          <div className="p-4 bg-indigo-50 rounded-lg">
            <h3 className="font-semibold text-indigo-700">Smart Recycling Vision System</h3>
            <p className="text-sm text-gray-700 mt-1">
              A student-made computer vision model that helps sort recyclable materials more accurately.
            </p>
            <p className="text-xs text-gray-600 mt-1">Funding needed: £5,000</p>
          </div>
        </div>

        <footer className="mt-8 text-center text-xs text-gray-500">
          Demo content • SDG 9 Student Innovation
        </footer>
      </div>
    </div>
  );
}