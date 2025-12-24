import { useEffect, useRef, useState } from 'react';
import {
  Trash2,
  AlertCircle,
  RefreshCw,
  MessageSquare,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { useChat } from '../../hooks/useChat';
import { useAppStore } from '../../store/appStore';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { ChatModeSelector } from './ChatModeSelector';
import { ChatHistory } from './ChatHistory';
import { SuggestedPrompts } from './SuggestedPrompts';
import { ChatMode, CHAT_MODE_CONFIGS } from '../../types/conversation';

export function ChatContainer() {
  const {
    conversations,
    activeConversationId,
    createConversation,
    deleteConversation,
    switchConversation,
    togglePinConversation,
    exportConversation
  } = useAppStore();

  const [showHistory, setShowHistory] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [chatMode, setChatMode] = useState<ChatMode>('assistant');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Get current conversation
  const currentConversation = conversations.find(c => c.id === activeConversationId);

  // Use the chat hook with the active conversation
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    clearHistory,
    retryLastMessage,
  } = useChat(activeConversationId, currentConversation?.mode || chatMode);

  // Create initial conversation if none exists
  useEffect(() => {
    if (conversations.length === 0 || !activeConversationId) {
      createConversation(chatMode);
    }
  }, []);

  // Update mode when switching conversations
  useEffect(() => {
    if (currentConversation) {
      setChatMode(currentConversation.mode);
    }
  }, [currentConversation]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
  }, [messages]);

  // Handle scroll to show/hide scroll-to-bottom button
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      setShowScrollButton(!isNearBottom && messages.length > 0);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    clearHistory();
    setShowClearConfirm(false);
  };

  const handleSendMessage = (text: string, files: File[]) => {
    sendMessage({ text, files });
  };

  const handleModeChange = (newMode: ChatMode) => {
    setChatMode(newMode);
    // Create a new conversation with the new mode
    createConversation(newMode);
  };

  const handleNewConversation = () => {
    createConversation(chatMode);
    setShowHistory(false);
  };

  const handlePromptSelect = (prompt: string) => {
    sendMessage({ text: prompt, files: [] });
  };

  const modeConfig = CHAT_MODE_CONFIGS[chatMode];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* History Sidebar - Desktop */}
      <div className={`hidden lg:block w-80 flex-shrink-0 ${showHistory ? '' : 'hidden'}`}>
        <ChatHistory
          conversations={conversations}
          activeConversationId={activeConversationId}
          onConversationSelect={switchConversation}
          onNewConversation={handleNewConversation}
          onDeleteConversation={deleteConversation}
          onTogglePin={togglePinConversation}
          onExportConversation={exportConversation}
        />
      </div>

      {/* History Sidebar - Mobile */}
      {showHistory && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50">
          <div className="absolute inset-y-0 left-0 w-full max-w-sm bg-white shadow-xl">
            <ChatHistory
              conversations={conversations}
              activeConversationId={activeConversationId}
              onConversationSelect={switchConversation}
              onNewConversation={handleNewConversation}
              onDeleteConversation={deleteConversation}
              onTogglePin={togglePinConversation}
              onExportConversation={exportConversation}
              onClose={() => setShowHistory(false)}
              isMobile={true}
            />
          </div>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Header */}
        <div className="flex-shrink-0 bg-white border-b border-gray-200 shadow-sm">
          <div className="px-4 py-3">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Toggle history"
                >
                  {showHistory ? <X size={20} /> : <Menu size={20} />}
                </button>

                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="hidden lg:block p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Toggle history"
                >
                  <Menu size={20} />
                </button>

                <div className={`p-2 bg-gradient-to-br ${modeConfig.color} rounded-lg`}>
                  <MessageSquare size={24} className="text-white" />
                </div>

                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    {currentConversation?.title || 'AI Chat Assistant'}
                  </h1>
                  <p className="text-sm text-gray-500">
                    Powered by Google Gemini - Multi-modal AI
                  </p>
                </div>
              </div>

              {/* Clear history button */}
              {messages.length > 0 && (
                <div className="relative">
                  <button
                    onClick={() => setShowClearConfirm(true)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Clear chat history"
                  >
                    <Trash2 size={16} />
                    <span className="hidden sm:inline">Clear</span>
                  </button>

                  {/* Confirmation dialog */}
                  {showClearConfirm && (
                    <div className="absolute right-0 top-full mt-2 w-64 p-4 bg-white border border-gray-200 rounded-lg shadow-xl z-10">
                      <p className="text-sm text-gray-700 mb-3">
                        Clear all messages in this conversation?
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={handleClearHistory}
                          className="flex-1 px-3 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                        >
                          Clear
                        </button>
                        <button
                          onClick={() => setShowClearConfirm(false)}
                          className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mode Selector */}
            <div className="flex items-center gap-3">
              <ChatModeSelector
                currentMode={chatMode}
                onModeChange={handleModeChange}
                disabled={isLoading}
              />

              {currentConversation && (
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <MessageSquare size={14} />
                  <span>{messages.length} messages</span>
                  {currentConversation.tokenCount && currentConversation.tokenCount > 0 && (
                    <>
                      <span>•</span>
                      <Sparkles size={14} />
                      <span>~{currentConversation.tokenCount} tokens</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Messages area */}
        <div ref={messagesContainerRef} className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            // Empty state with suggested prompts
            <div className="flex flex-col items-center justify-center h-full p-8">
              <div className="text-center max-w-md mb-8">
                <div className={`inline-flex p-4 bg-gradient-to-br ${modeConfig.color} rounded-full mb-4`}>
                  <span className="text-4xl">{modeConfig.icon}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {modeConfig.name}
                </h2>
                <p className="text-gray-600 mb-6">{modeConfig.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  <div className="p-3 bg-white rounded-lg border border-gray-200">
                    <h3 className="font-semibold text-sm text-gray-900 mb-1">
                      Context Aware
                    </h3>
                    <p className="text-xs text-gray-600">
                      Remembers conversation history for better responses
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-gray-200">
                    <h3 className="font-semibold text-sm text-gray-900 mb-1">
                      Multi-modal
                    </h3>
                    <p className="text-xs text-gray-600">
                      Analyze images, videos, and documents
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-gray-200">
                    <h3 className="font-semibold text-sm text-gray-900 mb-1">
                      Smart Caching
                    </h3>
                    <p className="text-xs text-gray-600">
                      Faster responses for repeated queries
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-gray-200">
                    <h3 className="font-semibold text-sm text-gray-900 mb-1">
                      Export & Save
                    </h3>
                    <p className="text-xs text-gray-600">
                      Download conversations as JSON files
                    </p>
                  </div>
                </div>
              </div>

              <SuggestedPrompts
                mode={chatMode}
                onPromptSelect={handlePromptSelect}
                hasMessages={messages.length > 0}
              />
            </div>
          ) : (
            // Messages list
            <div className="max-w-4xl mx-auto">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}

          {/* Scroll to bottom button */}
          {showScrollButton && (
            <button
              onClick={scrollToBottom}
              className="fixed bottom-24 right-8 p-3 bg-white border border-gray-300 rounded-full shadow-lg hover:shadow-xl transition-shadow z-10"
              title="Scroll to bottom"
            >
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Error banner */}
        {error && (
          <div className="flex-shrink-0 bg-red-50 border-t border-red-200 px-4 py-3">
            <div className="flex items-start gap-2">
              <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-red-700 font-medium">Error</p>
                <p className="text-sm text-red-600">{error}</p>
              </div>
              <button
                onClick={retryLastMessage}
                className="flex items-center gap-1 px-3 py-1 text-sm text-red-600 hover:bg-red-100 rounded transition-colors"
                title="Retry"
              >
                <RefreshCw size={14} />
                <span>Retry</span>
              </button>
            </div>
          </div>
        )}

        {/* Input area */}
        <div className="flex-shrink-0 max-w-4xl mx-auto w-full">
          <ChatInput onSend={handleSendMessage} isLoading={isLoading} />
        </div>

        {/* Footer info */}
        <div className="flex-shrink-0 bg-gray-100 border-t border-gray-200 px-4 py-2">
          <p className="text-xs text-center text-gray-500">
            AI responses may contain errors. Please verify important information. • Mode:{' '}
            {modeConfig.name} (temp: {modeConfig.temperature}, max tokens:{' '}
            {modeConfig.maxTokens})
            {' • '}
            <a
              href="https://ai.google.dev/gemini-api/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Powered by Google Gemini
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
