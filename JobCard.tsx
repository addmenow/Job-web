import React from 'react';

interface JobProps {
  serialNumber: string;
  title: string;
  salary: number;
  salaryType: string;
  contractDuration: string;
  qualification: string;
  country: string;
  flag: string;
  telegramLink: string;
  emailLink: string;
}

const JobCard: React.FC<JobProps> = ({
  serialNumber,
  title,
  salary,
  salaryType,
  contractDuration,
  qualification,
  country,
  flag,
  telegramLink,
  emailLink
}) => {
  return (
    <div className="border rounded-lg p-4 shadow-md mb-4 bg-white">
      <div className="flex items-center gap-4 mb-2">
        <span className="text-2xl">{flag}</span>
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <p>{qualification} | {salary} {salaryType} | {contractDuration}</p>
      <div className="mt-2 flex gap-2">
        <a href={emailLink} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Apply via Email</a>
        <a href={telegramLink} target="_blank" className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Apply via Telegram</a>
      </div>
    </div>
  );
};

export default JobCard;