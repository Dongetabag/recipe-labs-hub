/**
 * Chat System Integration Examples
 *
 * This file demonstrates different ways to integrate the AI chat system
 * into your application.
 */

import { useState } from 'react';
import { ChatContainer } from '../components/chat';
import { useChat } from '../hooks/useChat';
import { geminiService } from '../services/geminiService';

// ============================================================================
// EXAMPLE 1: Full Chat Interface (Simplest)
// ============================================================================

/**
 * Drop-in chat interface - just render and go!
 */
export function Example1_FullChatInterface() {
  return (
    <div className="h-screen">
      <ChatContainer />
    </div>
  );
}

// ============================================================================
// EXAMPLE 2: Chat with Custom Header
// ============================================================================

/**
 * Chat interface with a custom header/branding
 */
export function Example2_CustomHeader() {
  return (
    <div className="h-screen flex flex-col">
      {/* Your custom header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold">My Custom AI Assistant</h1>
        <p className="text-sm opacity-90">Powered by Recipe Labs</p>
      </header>

      {/* Chat interface */}
      <div className="flex-1 min-h-0">
        <ChatContainer />
      </div>
    </div>
  );
}

// ============================================================================
// EXAMPLE 3: Embedded Chat (Sidebar)
// ============================================================================

/**
 * Chat embedded as a sidebar alongside your main content
 */
export function Example3_SidebarChat() {
  const [isChatOpen, setIsChatOpen] = useState(true);

  return (
    <div className="h-screen flex">
      {/* Main content */}
      <div className="flex-1 p-8 overflow-auto">
        <h1 className="text-3xl font-bold mb-4">Your Main Application</h1>
        <p className="text-gray-600 mb-4">
          Your content goes here. The chat is available in the sidebar.
        </p>
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {isChatOpen ? 'Hide' : 'Show'} AI Assistant
        </button>
      </div>

      {/* Chat sidebar */}
      {isChatOpen && (
        <div className="w-96 border-l border-gray-200 flex-shrink-0">
          <ChatContainer />
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXAMPLE 4: Popup Chat Widget
// ============================================================================

/**
 * Chat as a popup widget (like a help chat)
 */
export function Example4_ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative h-screen">
      {/* Your main app */}
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Your Application</h1>
        <p className="text-gray-600">
          Click the chat button in the bottom-right corner.
        </p>
      </div>

      {/* Chat toggle button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      )}

      {/* Chat popup */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 w-96 h-[600px] bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col">
          <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
            <h3 className="font-semibold">AI Assistant</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white hover:bg-opacity-20 rounded"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-1 min-h-0">
            <ChatContainer />
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXAMPLE 5: Custom Chat UI using useChat Hook
// ============================================================================

/**
 * Build your own chat UI with the useChat hook
 * Note: You need to provide a conversationId from your app store
 */
export function Example5_CustomChatUI({ conversationId = 'demo-conversation' }: { conversationId?: string }) {
  const { messages, isLoading, sendMessage, clearHistory } = useChat(conversationId);
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      sendMessage({ text: input, files: [] });
      setInput('');
    }
  };

  return (
    <div className="h-screen flex flex-col max-w-2xl mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Custom Chat UI</h1>
        <button
          onClick={clearHistory}
          className="text-sm text-red-600 hover:text-red-700"
        >
          Clear
        </button>
      </div>

      <div className="flex-1 overflow-auto space-y-4 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-3 rounded-lg ${
              msg.role === 'user'
                ? 'bg-blue-100 ml-auto max-w-[80%]'
                : 'bg-gray-100 mr-auto max-w-[80%]'
            }`}
          >
            <p className="text-sm font-semibold mb-1">
              {msg.role === 'user' ? 'You' : 'AI'}
            </p>
            <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// EXAMPLE 6: Direct Service Usage (No UI)
// ============================================================================

/**
 * Use Gemini service directly without the chat UI
 */
export function Example6_DirectServiceUsage() {
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const analyzeImage = async (file: File) => {
    setLoading(true);
    const result = await geminiService.analyzeImage(
      file,
      'Describe this image in detail'
    );
    setResponse(result.text || result.error || 'No response');
    setLoading(false);
  };

  const askQuestion = async (question: string) => {
    setLoading(true);
    const result = await geminiService.sendTextMessage(question);
    setResponse(result.text || result.error || 'No response');
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Direct Service Usage</h1>

      <div className="space-y-4 mb-6">
        <button
          onClick={() => askQuestion('What is the meaning of life?')}
          disabled={loading}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          Ask a Question
        </button>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">
            Analyze Image:
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) analyzeImage(file);
            }}
            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </label>
      </div>

      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent"></div>
          <p className="mt-2 text-gray-600">Processing...</p>
        </div>
      )}

      {response && !loading && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Response:</h3>
          <p className="text-sm whitespace-pre-wrap">{response}</p>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXAMPLE 7: Streaming Response Example
// ============================================================================

/**
 * Display streaming responses in real-time
 */
export function Example7_StreamingExample() {
  const [streamedText, setStreamedText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  const startStreaming = async () => {
    setStreamedText('');
    setIsStreaming(true);

    try {
      let fullText = '';
      for await (const chunk of geminiService.sendMessageStream(
        'Write a short story about a robot learning to paint'
      )) {
        if (chunk.error) {
          setStreamedText(prev => prev + '\n\nError: ' + chunk.error);
          break;
        }
        if (chunk.chunk) {
          fullText += chunk.chunk;
          setStreamedText(fullText);
        }
        if (chunk.done) {
          break;
        }
      }
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Streaming Response Example</h1>

      <button
        onClick={startStreaming}
        disabled={isStreaming}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {isStreaming ? 'Streaming...' : 'Start Streaming Story'}
      </button>

      <div className="bg-gray-50 p-4 rounded-lg min-h-[200px]">
        <p className="text-sm whitespace-pre-wrap">
          {streamedText || 'Click the button to start streaming...'}
        </p>
        {isStreaming && (
          <span className="inline-block animate-pulse">▊</span>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// EXAMPLE 8: Multi-Modal Example
// ============================================================================

/**
 * Combine text and images in a single request
 */
export function Example8_MultiModalExample() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const analyzeRecipe = async (imageFile: File) => {
    setLoading(true);
    const result = await geminiService.analyzeImage(
      imageFile,
      'Analyze this recipe image and provide: 1) List of ingredients you can see, 2) Estimated cooking time, 3) Difficulty level, 4) Suggested wine pairing'
    );
    setResult(result.text || result.error || 'No response');
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Multi-Modal Recipe Analyzer</h1>

      <label className="block mb-4">
        <span className="text-sm font-medium text-gray-700">
          Upload a recipe image:
        </span>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) analyzeRecipe(file);
          }}
          className="mt-1 block w-full"
        />
      </label>

      {loading && <p className="text-gray-600">Analyzing recipe...</p>}

      {result && (
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Analysis:</h3>
          <p className="text-sm whitespace-pre-wrap">{result}</p>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// Export All Examples
// ============================================================================

export const ChatIntegrationExamples = {
  Example1_FullChatInterface,
  Example2_CustomHeader,
  Example3_SidebarChat,
  Example4_ChatWidget,
  Example5_CustomChatUI,
  Example6_DirectServiceUsage,
  Example7_StreamingExample,
  Example8_MultiModalExample,
};
