
import React from 'react';
import GitHubIcon from './icons/GitHubIcon';
import GoogleAIIcon from './icons/GoogleAIIcon';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-12">
      <div className="flex justify-center items-center gap-4 md:gap-6 mb-6">
        <GitHubIcon className="w-12 h-12 md:w-16 md:h-16 text-white" />
        <div className="text-3xl md:text-4xl font-thin text-slate-500">+</div>
        <GoogleAIIcon className="w-12 h-12 md:w-16 md:h-16" />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-4">
        Integrate GitHub with Google AI Studio
      </h1>
      <p className="max-w-2xl mx-auto text-lg text-slate-400">
        Unlock powerful new workflows by connecting your code repositories directly to Gemini. This guide will walk you through the entire process, step-by-step.
      </p>
    </header>
  );
};

export default Header;
