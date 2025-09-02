
import React from 'react';

const faqData = [
  {
    question: "Is it safe to give Google AI Studio a Personal Access Token?",
    answer: "Yes, when you create a token with only the 'repo' scope, you are granting read-only access to your code. Google AI Studio will store this token securely. For maximum security, always set an expiration date on your tokens and revoke them if they are no longer needed."
  },
  {
    question: "Can Gemini modify my code or create pull requests?",
    answer: "No. The standard 'repo' scope PAT provides read-only access. The integration allows Gemini to read and analyze your code, but it does not have permission to write, commit, or otherwise modify your repositories."
  },
  {
    question: "What if I get an authentication error?",
    answer: "First, double-check that you copied the Personal Access Token correctly. If that doesn't work, ensure you selected the 'repo' scope when creating the token on GitHub. You may need to generate a new token if you've lost the original or it has expired."
  },
  {
    question: "Does this work with private repositories?",
    answer: "Yes! The primary benefit of this integration is to allow Gemini to securely access and reason about your private codebases."
  }
];

const Faq: React.FC = () => {
  return (
    <div className="mt-16">
      <h2 className="text-3xl font-bold text-center text-white mb-8">Frequently Asked Questions</h2>
      <div className="space-y-4 max-w-3xl mx-auto">
        {faqData.map((item, index) => (
          <div key={index} className="bg-slate-800/60 border border-slate-700 rounded-lg p-5">
            <h3 className="font-semibold text-lg text-cyan-300 mb-2">{item.question}</h3>
            <p className="text-slate-400">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
