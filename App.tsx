
import React from 'react';
import Header from './components/Header';
import Prerequisites from './components/Prerequisites';
import Step from './components/Step';
import CodeBlock from './components/CodeBlock';
import Faq from './components/Faq';

const App: React.FC = () => {
  const apiExampleCode = `
import { GoogleGenAI } from "@google/genai";

// This is a CONCEPTUAL example.
// The exact tool name and parameters may differ.
// This assumes you have already connected GitHub in the AI Studio UI.

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function analyzeRepo() {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: "Summarize the open pull requests in the repo 'example/project-x'",
    // The model uses the GitHub tool connected in AI Studio.
    // The exact tool schema might not be 'googleSearch' but a specific one for GitHub.
    // For this conceptual example, we show how a tool would be invoked.
    config: {
      tools: [{
        // This is a hypothetical tool definition for demonstration
        github: {
          repository: 'example/project-x'
        }
      }]
    }
  });
  console.log(response.text);
}

analyzeRepo();
  `.trim();

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-300">
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <Header />
        <Prerequisites />
        
        <div className="space-y-8 mt-12">
          <h2 className="text-3xl font-bold text-center text-white mb-8">The Integration Steps</h2>

          <Step number={1} title="Create a GitHub Personal Access Token (PAT)">
            <p className="mb-4">First, you need to generate a secure token from GitHub to allow Google AI Studio to access your repositories. This is safer than using your password.</p>
            <ol className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
              <li>Navigate to <a href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">github.com/settings/tokens</a>.</li>
              <li>Click <strong>Generate new token</strong> and select <strong>Generate new token (classic)</strong>.</li>
              <li>Give your token a descriptive name, like "Google-AI-Studio-Integration".</li>
              <li>Set an expiration date. For better security, don't set it to "No expiration".</li>
              <li className="font-semibold text-amber-400">Under "Select scopes", check the box for <strong><code>repo</code></strong>. This is crucial as it grants permission to access your repositories.</li>
              <li>Scroll down and click <strong>Generate token</strong>.</li>
              <li>Copy the token immediately and save it somewhere secure. You will not be able to see it again.</li>
            </ol>
          </Step>

          <Step number={2} title="Navigate to Google AI Studio Tools">
            <p className="mb-4">With your token in hand, head over to Google AI Studio to set up the connection.</p>
            <ol className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
              <li>Open <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Google AI Studio</a> and sign in.</li>
              <li>Create a new prompt (e.g., "New chat prompt").</li>
              <li>In the prompt interface, look for a section or button labeled <strong>Tools</strong>. It might be in a sidebar or toolbar, often represented by a puzzle piece icon.</li>
            </ol>
          </Step>

          <Step number={3} title="Add and Authenticate the GitHub Tool">
            <p className="mb-4">Now, you'll add the official GitHub tool and provide your access token.</p>
            <ol className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
              <li>From the Tools menu, find and select <strong>GitHub</strong>.</li>
              <li>A configuration window or authentication modal will appear.</li>
              <li>It will prompt you to enter your <strong>Personal Access Token (PAT)</strong>.</li>
              <li>Paste the token you generated in Step 1 into the field.</li>
              <li>Save or Authorize the connection. AI Studio will securely store this token.</li>
            </ol>
          </Step>

          <Step number={4} title="Use the GitHub Tool in Your Prompts">
            <p className="mb-4">You're all set! You can now reference your GitHub repositories directly in your prompts using a special syntax.</p>
            <p className="mb-2 text-slate-400">Use the <code>@github:owner/repo/path/to/file</code> format to reference specific files, or just <code>@github:owner/repo</code> for the whole repository.</p>
            <div className="space-y-4">
              <CodeBlock language="text" code="Summarize the key logic in the main function of @github:my-username/my-awesome-project/src/index.js" />
              <CodeBlock language="text" code="What are the main dependencies listed in @github:another-user/another-repo/package.json?" />
              <CodeBlock language="text" code="Based on the README at @github:my-username/my-awesome-project/README.md, what is the primary purpose of this repository?" />
            </div>
          </Step>

          <Step number={5} title="Bonus: Conceptual API Usage">
            <p className="mb-4">While the primary integration happens in the UI, this connection can be leveraged programmatically via the Gemini API. Once a tool is connected in AI Studio, you can instruct the model to use it in your API calls.</p>
            <p className="mb-4 text-slate-400">The following is a <strong>conceptual example</strong> showing how you might prompt the model to use its connected GitHub tool. The actual tool name and parameters might differ from this illustration.</p>
            <CodeBlock language="javascript" code={apiExampleCode} />
          </Step>
        </div>

        <Faq />
      </main>
    </div>
  );
};

export default App;
