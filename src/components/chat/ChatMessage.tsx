import { useState } from 'react';
import { Copy, Check, User, Bot, AlertCircle } from 'lucide-react';
import { ChatMessage as ChatMessageType } from '../../types/chat';
import { FilePreview } from './FilePreview';

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);

  const isUser = message.role === 'user';
  const isAssistant = message.role === 'assistant';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy message:', error);
    }
  };

  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  };

  const renderContent = () => {
    if (!message.content && message.isStreaming) {
      return (
        <div className="flex items-center gap-2 text-gray-400">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
          <span className="text-sm">Thinking...</span>
        </div>
      );
    }

    // Simple markdown-like rendering
    return <MarkdownContent content={message.content} />;
  };

  return (
    <div className={`flex gap-3 p-4 ${isUser ? 'bg-white' : 'bg-gray-50'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
      }`}>
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>

      {/* Message Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-gray-900">
            {isUser ? 'You' : 'AI Assistant'}
          </span>
          <span className="text-xs text-gray-500">
            {formatTimestamp(message.timestamp)}
          </span>
          {message.isStreaming && (
            <span className="text-xs text-blue-500 animate-pulse">
              Streaming...
            </span>
          )}
        </div>

        {/* Error state */}
        {message.error && (
          <div className="mb-2 p-2 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
            <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-red-700 font-medium">Error</p>
              <p className="text-xs text-red-600">{message.error}</p>
            </div>
          </div>
        )}

        {/* File attachments */}
        {message.files && message.files.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {message.files.map(file => (
              <div key={file.id} className="max-w-xs">
                <FilePreview file={file} compact />
              </div>
            ))}
          </div>
        )}

        {/* Text content */}
        <div className="prose prose-sm max-w-none text-gray-800">
          {renderContent()}
        </div>

        {/* Copy button for assistant messages */}
        {isAssistant && message.content && !message.isStreaming && (
          <button
            onClick={handleCopy}
            className="mt-2 inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
            title="Copy message"
          >
            {copied ? (
              <>
                <Check size={14} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

// Simple markdown-like content renderer
function MarkdownContent({ content }: { content: string }) {
  const lines = content.split('\n');
  const elements: JSX.Element[] = [];
  let inCodeBlock = false;
  let codeBlockContent: string[] = [];
  let codeBlockLanguage = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code block detection
    if (line.startsWith('```')) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeBlockLanguage = line.slice(3).trim();
        codeBlockContent = [];
      } else {
        elements.push(
          <CodeBlock
            key={`code-${i}`}
            code={codeBlockContent.join('\n')}
            language={codeBlockLanguage}
          />
        );
        inCodeBlock = false;
        codeBlockContent = [];
        codeBlockLanguage = '';
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    // Headers
    if (line.startsWith('# ')) {
      elements.push(
        <h1 key={i} className="text-2xl font-bold mt-4 mb-2">
          {line.slice(2)}
        </h1>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="text-xl font-bold mt-3 mb-2">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-lg font-bold mt-2 mb-1">
          {line.slice(4)}
        </h3>
      );
    }
    // Lists
    else if (line.match(/^[\*\-] /)) {
      elements.push(
        <li key={i} className="ml-4">
          {formatInlineMarkdown(line.slice(2))}
        </li>
      );
    } else if (line.match(/^\d+\. /)) {
      elements.push(
        <li key={i} className="ml-4 list-decimal">
          {formatInlineMarkdown(line.replace(/^\d+\. /, ''))}
        </li>
      );
    }
    // Inline code
    else if (line.trim() === '') {
      elements.push(<br key={i} />);
    } else {
      elements.push(
        <p key={i} className="mb-2">
          {formatInlineMarkdown(line)}
        </p>
      );
    }
  }

  return <div>{elements}</div>;
}

function formatInlineMarkdown(text: string): JSX.Element {
  const parts: (string | JSX.Element)[] = [];
  let currentText = text;
  let key = 0;

  // Inline code
  const codeRegex = /`([^`]+)`/g;
  let match;
  let lastIndex = 0;

  while ((match = codeRegex.exec(currentText)) !== null) {
    if (match.index > lastIndex) {
      parts.push(...formatBoldItalic(currentText.slice(lastIndex, match.index), key++));
    }
    parts.push(
      <code
        key={key++}
        className="px-1.5 py-0.5 bg-gray-100 text-red-600 rounded text-sm font-mono"
      >
        {match[1]}
      </code>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < currentText.length) {
    parts.push(...formatBoldItalic(currentText.slice(lastIndex), key++));
  }

  return <>{parts}</>;
}

function formatBoldItalic(text: string, baseKey: number): (string | JSX.Element)[] {
  const parts: (string | JSX.Element)[] = [];
  let key = baseKey;

  // Bold
  const boldRegex = /\*\*([^*]+)\*\*/g;
  let match;
  let lastIndex = 0;

  while ((match = boldRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    parts.push(
      <strong key={key++} className="font-semibold">
        {match[1]}
      </strong>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

interface CodeBlockProps {
  code: string;
  language: string;
}

function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy code:', error);
    }
  };

  return (
    <div className="relative my-3 rounded-lg overflow-hidden bg-gray-900">
      {language && (
        <div className="px-4 py-2 bg-gray-800 text-gray-300 text-xs font-mono flex items-center justify-between">
          <span>{language}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 text-xs text-gray-300 hover:text-white hover:bg-gray-700 rounded transition-colors"
          >
            {copied ? (
              <>
                <Check size={12} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      )}
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm font-mono text-gray-100 leading-relaxed">
          {code}
        </code>
      </pre>
    </div>
  );
}
