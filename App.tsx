import React from 'react';
import { jobsData } from './jobsData';
import JobCard from './JobCard';
import './styles.css';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">NextGen – Connecting Talent to Opportunity</h1>
        <p className="text-lg text-gray-700">Find your perfect job opportunity worldwide</p>
      </header>
      <main className="max-w-4xl mx-auto">
        {jobsData.map(job => (
          <JobCard key={job.serialNumber} {...job} />
        ))}
      </main>
    </div>
  );
};

export default App;