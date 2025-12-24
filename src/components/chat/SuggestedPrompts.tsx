import { Sparkles, Code, BarChart, Lightbulb } from 'lucide-react';
import { ChatMode } from '../../types/conversation';

interface Prompt {
  text: string;
  icon: React.ReactNode;
  category: string;
}

interface SuggestedPromptsProps {
  mode: ChatMode;
  onPromptSelect: (prompt: string) => void;
  hasMessages?: boolean;
}

const PROMPTS_BY_MODE: Record<ChatMode, Prompt[]> = {
  'assistant': [
    {
      text: 'Explain quantum computing in simple terms',
      icon: <Lightbulb size={16} />,
      category: 'Learning'
    },
    {
      text: 'Help me plan a productive morning routine',
      icon: <Sparkles size={16} />,
      category: 'Productivity'
    },
    {
      text: 'What are the latest trends in AI?',
      icon: <BarChart size={16} />,
      category: 'Research'
    },
    {
      text: 'Suggest a creative writing exercise',
      icon: <Lightbulb size={16} />,
      category: 'Creative'
    }
  ],
  'code-helper': [
    {
      text: 'Review this React component for best practices',
      icon: <Code size={16} />,
      category: 'Review'
    },
    {
      text: 'Explain the difference between Promise and async/await',
      icon: <Lightbulb size={16} />,
      category: 'Concept'
    },
    {
      text: 'Help me debug a TypeScript type error',
      icon: <Code size={16} />,
      category: 'Debug'
    },
    {
      text: 'Write a function to debounce API calls',
      icon: <Code size={16} />,
      category: 'Implementation'
    }
  ],
  'analyst': [
    {
      text: 'Analyze this dataset and identify trends',
      icon: <BarChart size={16} />,
      category: 'Analysis'
    },
    {
      text: 'Calculate the ROI for this marketing campaign',
      icon: <BarChart size={16} />,
      category: 'Metrics'
    },
    {
      text: 'What visualization would best represent this data?',
      icon: <Lightbulb size={16} />,
      category: 'Visualization'
    },
    {
      text: 'Interpret these statistical results',
      icon: <BarChart size={16} />,
      category: 'Interpretation'
    }
  ],
  'creative-writer': [
    {
      text: 'Write a compelling product description',
      icon: <Sparkles size={16} />,
      category: 'Marketing'
    },
    {
      text: 'Create a short story about time travel',
      icon: <Lightbulb size={16} />,
      category: 'Fiction'
    },
    {
      text: 'Brainstorm blog post ideas for tech startup',
      icon: <Sparkles size={16} />,
      category: 'Content'
    },
    {
      text: 'Improve this paragraph for better engagement',
      icon: <Sparkles size={16} />,
      category: 'Editing'
    }
  ]
};

export function SuggestedPrompts({ mode, onPromptSelect, hasMessages }: SuggestedPromptsProps) {
  const prompts = PROMPTS_BY_MODE[mode];

  if (hasMessages) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6 text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center justify-center gap-2">
          <Sparkles size={20} className="text-purple-500" />
          Suggested Prompts
        </h3>
        <p className="text-sm text-gray-600">
          Get started with these example prompts, or ask your own question
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {prompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onPromptSelect(prompt.text)}
            className="group flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:border-purple-300 hover:shadow-md transition-all text-left"
          >
            <div className="flex-shrink-0 p-2 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg group-hover:from-purple-100 group-hover:to-blue-100 transition-colors">
              {prompt.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-purple-600 mb-1">
                {prompt.category}
              </div>
              <div className="text-sm text-gray-900 group-hover:text-purple-700 transition-colors">
                {prompt.text}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">
          Click any prompt to start, or type your own question below
        </p>
      </div>
    </div>
  );
}
