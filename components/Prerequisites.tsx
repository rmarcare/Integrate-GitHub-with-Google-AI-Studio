
import React from 'react';
import CheckIcon from './icons/CheckIcon';

const prerequisitesList = [
  "A Google Account with access to AI Studio.",
  "A GitHub Account where you can create a Personal Access Token.",
  "At least one repository you wish to connect."
];

const Prerequisites: React.FC = () => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h2 className="text-2xl font-bold text-white mb-4">What You'll Need</h2>
      <ul className="space-y-3">
        {prerequisitesList.map((item, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon className="w-6 h-6 text-green-400 mr-3 flex-shrink-0 mt-1" />
            <span className="text-slate-300">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Prerequisites;
