# AI Chat System Documentation

## Overview

This is an enterprise-grade AI chat system integrated with Google Gemini, featuring multi-modal support for text, images, videos, and documents.

## Features

### Core Capabilities
- **Text Chat**: Intelligent conversational AI powered by Google Gemini 1.5 Pro
- **Image Analysis**: Upload or paste images for detailed AI analysis
- **Video Processing**: Analyze video content with AI-powered insights
- **Document Analysis**: Extract insights from PDFs, text files, and markdown documents
- **Streaming Responses**: Real-time streaming of AI responses for better UX
- **Persistent History**: Chat history saved to localStorage
- **Error Handling**: Comprehensive error handling with retry mechanisms
- **Rate Limiting**: Built-in rate limiting to respect API quotas

### User Experience
- **Drag & Drop**: Drag and drop files directly into the chat
- **Clipboard Support**: Paste images directly from clipboard
- **Auto-resize Input**: Text input automatically adjusts height
- **Markdown Rendering**: AI responses rendered with markdown formatting
- **Code Syntax Highlighting**: Code blocks with language detection
- **Copy to Clipboard**: Easy copying of messages and code blocks
- **Mobile Responsive**: Fully responsive design for all devices
- **Loading States**: Clear visual feedback during processing
- **File Previews**: Preview uploaded files before sending

## File Structure

```
src/
├── types/
│   └── chat.ts                    # TypeScript types and interfaces
├── services/
│   └── geminiService.ts           # Gemini API integration
├── hooks/
│   └── useChat.ts                 # Chat state management hook
└── components/
    └── chat/
        ├── ChatContainer.tsx      # Main chat container
        ├── ChatMessage.tsx        # Message display component
        ├── ChatInput.tsx          # Multi-modal input component
        ├── FilePreview.tsx        # File preview component
        └── index.ts               # Barrel export
```

## Installation

### 1. Environment Setup

Create a `.env` file in the project root:

```bash
VITE_GEMINI_API_KEY=your_api_key_here
```

Get your API key from: https://ai.google.dev/

### 2. Dependencies

All required dependencies are already in package.json:
- React 18.2.0+
- lucide-react for icons
- TypeScript for type safety
- Vite for build tooling

No additional installations needed!

## Usage

### Basic Implementation

```tsx
import { ChatContainer } from './components/chat';

function App() {
  return (
    <div className="h-screen">
      <ChatContainer />
    </div>
  );
}

export default App;
```

### Custom Hook Usage

If you want to build a custom chat UI, use the `useChat` hook:

```tsx
import { useChat } from './hooks/useChat';
import { ChatMessage, ChatInput } from './components/chat';

function CustomChat() {
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    clearHistory,
  } = useChat();

  return (
    <div>
      {messages.map(msg => (
        <ChatMessage key={msg.id} message={msg} />
      ))}
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
}
```

### Direct Service Usage

For low-level control, use the Gemini service directly:

```tsx
import { geminiService } from './services/geminiService';

// Text message
const response = await geminiService.sendTextMessage('Hello!');

// Image analysis
const imageFile = // ... File object
const imageResponse = await geminiService.analyzeImage(
  imageFile,
  'What is in this image?'
);

// Streaming response
for await (const chunk of geminiService.sendMessageStream('Tell me a story')) {
  console.log(chunk.chunk);
  if (chunk.done) break;
}
```

## API Reference

### useChat Hook

```typescript
const {
  messages,        // ChatMessage[] - All chat messages
  isLoading,       // boolean - Loading state
  error,           // string | null - Error message
  sendMessage,     // (params: SendMessageParams) => Promise<void>
  clearHistory,    // () => void - Clear all messages
  cancelRequest,   // () => void - Cancel current request
  retryLastMessage,// () => void - Retry failed message
  deleteMessage,   // (id: string) => void - Delete specific message
} = useChat();
```

### geminiService

```typescript
// Text chat
sendTextMessage(message: string): Promise<GeminiResponse>

// Image analysis
analyzeImage(file: File, prompt?: string): Promise<GeminiResponse>

// Video analysis
analyzeVideo(file: File, prompt?: string): Promise<GeminiResponse>

// Document analysis
analyzeDocument(file: File, prompt?: string): Promise<GeminiResponse>

// Multi-modal message
sendMultiModalMessage(text: string, files: MessageFile[]): Promise<GeminiResponse>

// Streaming response
sendMessageStream(text: string, files?: MessageFile[]): AsyncGenerator<GeminiStreamResponse>

// Validate API key
validateApiKey(apiKey?: string): Promise<boolean>
```

## Supported File Types

### Images
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)

### Videos
- MP4 (.mp4)
- WebM (.webm)
- QuickTime (.mov)

### Documents
- PDF (.pdf)
- Plain Text (.txt)
- Markdown (.md)

### File Size Limits
- Maximum file size: 20MB per file
- Configurable via `DEFAULT_FILE_CONFIG` in `types/chat.ts`

## Features in Detail

### 1. Streaming Responses

The chat system uses streaming for real-time response delivery:

```typescript
// Streaming is automatically used in the useChat hook
// You can see tokens appearing in real-time
```

### 2. Error Handling

Multiple layers of error handling:
- Network error retry (up to 3 attempts)
- Server error retry with exponential backoff
- User-friendly error messages
- Retry button for failed messages

### 3. Rate Limiting

Built-in rate limiting to prevent API quota exhaustion:
- 1 second delay between requests
- Automatic queuing of requests
- Configurable via `RATE_LIMIT_DELAY` in geminiService.ts

### 4. Persistent Storage

Chat history automatically saved to localStorage:
- Survives page refreshes
- Can be cleared manually
- Configurable storage key

### 5. Markdown Rendering

AI responses support rich markdown formatting:
- Headers (h1, h2, h3)
- Bold and italic text
- Code blocks with syntax highlighting
- Lists (ordered and unordered)
- Inline code

## Configuration

### Rate Limiting

Edit `src/services/geminiService.ts`:

```typescript
const RATE_LIMIT_DELAY = 1000; // milliseconds
const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // milliseconds
```

### File Upload Limits

Edit `src/types/chat.ts`:

```typescript
export const DEFAULT_FILE_CONFIG: FileUploadConfig = {
  maxSize: 20 * 1024 * 1024, // 20MB
  acceptedImageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  acceptedVideoTypes: ['video/mp4', 'video/webm', 'video/quicktime'],
  acceptedDocumentTypes: ['application/pdf', 'text/plain', 'text/markdown'],
};
```

### Gemini Model

Edit `src/services/geminiService.ts`:

```typescript
const DEFAULT_MODEL = 'gemini-1.5-pro'; // or 'gemini-1.5-flash' for faster responses
```

## Best Practices

### 1. Error Handling

Always handle errors gracefully:

```typescript
const { error } = useChat();

if (error) {
  // Show error to user
  console.error('Chat error:', error);
}
```

### 2. File Validation

Validate files before uploading:

```typescript
import { isFileTypeSupported, DEFAULT_FILE_CONFIG } from './types/chat';

if (!isFileTypeSupported(file.type)) {
  alert('File type not supported');
}

if (file.size > DEFAULT_FILE_CONFIG.maxSize) {
  alert('File too large');
}
```

### 3. Performance

For better performance:
- Use streaming for long responses
- Clear old messages periodically
- Compress large images before upload
- Use gemini-1.5-flash for faster responses (at cost of quality)

### 4. Security

Protect your API key:
- Never commit `.env` to version control
- Use environment variables
- Rotate API keys regularly
- Set up API key restrictions in Google Cloud Console

## Troubleshooting

### API Key Issues

```typescript
import { geminiService } from './services/geminiService';

const isValid = await geminiService.validateApiKey();
if (!isValid) {
  console.error('Invalid API key');
}
```

### Network Errors

The system automatically retries network errors up to 3 times. If issues persist:
1. Check your internet connection
2. Verify API key is correct
3. Check Google Cloud Console for API status
4. Verify API quotas haven't been exceeded

### File Upload Issues

Common issues:
- File too large: Reduce file size or increase `maxSize` limit
- Unsupported type: Check `DEFAULT_FILE_CONFIG` for supported types
- Network timeout: Large files may timeout; consider reducing size

## Advanced Features

### Custom Prompts

Customize AI behavior with system prompts:

```typescript
// For images
const response = await geminiService.analyzeImage(
  imageFile,
  'Analyze this image as a professional photographer would'
);

// For videos
const response = await geminiService.analyzeVideo(
  videoFile,
  'Summarize the key events in this video chronologically'
);
```

### Generation Config

Modify the AI's behavior by editing `generationConfig` in geminiService.ts:

```typescript
generationConfig: {
  temperature: 0.7,     // 0-1, higher = more creative
  topK: 40,             // Consider top K tokens
  topP: 0.95,           // Nucleus sampling threshold
  maxOutputTokens: 2048 // Maximum response length
}
```

## Performance Metrics

Expected performance:
- Text response: 1-3 seconds
- Image analysis: 2-5 seconds
- Video analysis: 5-15 seconds (depending on length)
- Document analysis: 2-8 seconds (depending on size)

## License

This chat system is part of the Recipe Labs Hub project.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Google Gemini API documentation: https://ai.google.dev/gemini-api/docs
3. Check the code comments for implementation details

## Future Enhancements

Potential improvements:
- Voice input integration
- Multi-language support
- Conversation branching
- Export chat history
- Custom themes
- Admin controls
- Analytics dashboard
- File type extensions
- Collaborative chat rooms
