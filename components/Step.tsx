
import React from 'react';

interface StepProps {
  number: number;
  title: string;
  children: React.ReactNode;
}

const Step: React.FC<StepProps> = ({ number, title, children }) => {
  return (
    <section className="bg-slate-800 border border-slate-700 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:border-cyan-500/50 hover:shadow-cyan-500/10">
      <div className="p-6 md:p-8">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-700 border-2 border-slate-600 flex items-center justify-center font-extrabold text-cyan-400 text-xl md:text-2xl">
            {number}
          </div>
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{title}</h3>
            <div className="text-base text-slate-300 prose prose-invert max-w-none">
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Step;
